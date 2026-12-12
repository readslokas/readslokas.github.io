// -------------------------------------------------
// Scroll speed
//
// Speed is a level from 1.0x to 9.0x, in steps of 0.1x. The control bar is
//   [home] [play/pause] [<<] [<] [ 2.0x ] [>] [>>]
// Each whole level has a fixed pixels-per-second (1x is a crawl, 9x is very fast);
// the tenths in between are a straight line from one to the next. < and >
// step 0.1x (hold to keep stepping), << and >> step a whole 1.0x. Changing the speed also starts the scroll,
// as picking a speed always did.
// -------------------------------------------------

const LEVEL_PX = [0.5, 40, 54, 66, 80, 86, 100, 116, 134];   // pixels per second at 1x..9x
const MIN_T = 10, MAX_T = 90;                 // the level, in tenths
const DEFAULT_T = 20;

const controls = document.getElementById("controls");

let levelT = DEFAULT_T;     // current level in tenths (20 = 2.0x)
let playing = false;
let speed = 0;              // pixels per second right now (0 while paused)

let lastTime = null;
let rafId = null;
let accumulator = 0;
let wakeLock = null;

let readoutEl = null;
let playBtn = null;

function pxFor(t) {
  const x = t / 10 - 1;
  const i = Math.min(Math.floor(x), LEVEL_PX.length - 2);
  return LEVEL_PX[i] + (LEVEL_PX[i + 1] - LEVEL_PX[i]) * (x - i);
}

function applySpeed() {
  speed = playing ? pxFor(levelT) : 0;
  accumulator = 0;
  refreshControls();
}

function changeLevel(deltaT) {
  levelT = Math.max(MIN_T, Math.min(MAX_T, levelT + deltaT));
  playing = true;
  applySpeed();
}

function togglePlay() {
  playing = !playing;
  applySpeed();
}

function refreshControls() {
  if (readoutEl) {
    readoutEl.textContent = (levelT / 10).toFixed(1) + "x";
    readoutEl.classList.toggle("paused", !playing);
  }
  if (playBtn) {
    playBtn.textContent = playing ? "❚❚" : "▶︎";
    playBtn.classList.toggle("playing", playing);
    playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
  }
}

function scrollLoop(t) {
  if (!lastTime) lastTime = t;

  const dt = (t - lastTime) / 1000;
  lastTime = t;

  accumulator += speed * dt;
  const px = Math.floor(accumulator);

  if (px) {
    window.scrollBy(0, px);
    accumulator -= px;
  }

  rafId = requestAnimationFrame(scrollLoop);
}

function startScroll() {
  cancelAnimationFrame(rafId);
  lastTime = null;
  accumulator = 0;
  rafId = requestAnimationFrame(scrollLoop);
}


function makeHomeButton() {
  // Same house icon as the Thiruppugazh / Thiruvasagam list pages.
  const btn = document.createElement("button");
  const ico = document.createElement("span");
  ico.className = "home-ico";
  ico.textContent = "\u{1F3E0}"; // 🏠
  btn.appendChild(ico);
  btn.classList.add("home-btn");
  btn.setAttribute("aria-label", "Home");
  btn.onclick = () => { window.location.href = "home.html"; };
  return btn;
}

// A speed button. Acts on press, and with `repeat` keeps stepping while held.
function makeStepButton(label, deltaT, cls, aria, repeat) {
  const btn = document.createElement("button");
  btn.textContent = label;
  btn.className = "spd " + cls;
  btn.setAttribute("aria-label", aria);
  let delay = null, timer = null;
  const fire = () => changeLevel(deltaT);
  const stop = () => {
    clearTimeout(delay);
    clearInterval(timer);
    delay = timer = null;
  };
  btn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    stop();
    fire();
    if (repeat) delay = setTimeout(() => { timer = setInterval(fire, 90); }, 400);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach((ev) =>
    btn.addEventListener(ev, stop));
  btn.addEventListener("contextmenu", (e) => e.preventDefault());
  // keyboard / accessibility "click" (a real tap already fired on pointerdown)
  btn.addEventListener("click", (e) => { if (e.detail === 0) fire(); });
  return btn;
}

function buildButtons() {
  controls.innerHTML = "";
  controls.appendChild(makeHomeButton());
  // No script picker here: the verse follows the script chosen on the
  // home / list pages. The shared CSS (script notes etc.) is still needed.
  if (window.RS && RS.injectLangCSS) RS.injectLangCSS();

  playBtn = document.createElement("button");
  playBtn.className = "spd play";
  playBtn.addEventListener("click", togglePlay);
  controls.appendChild(playBtn);

  controls.appendChild(makeStepButton("«", -10, "big", "Slower by 1.0x", false));
  controls.appendChild(makeStepButton("‹", -1, "small", "Slower by 0.1x", true));

  // the speed itself is a button too: tap it to pause / resume
  readoutEl = document.createElement("button");
  readoutEl.className = "spd read";
  readoutEl.addEventListener("click", togglePlay);
  controls.appendChild(readoutEl);

  controls.appendChild(makeStepButton("›", 1, "small", "Faster by 0.1x", true));
  controls.appendChild(makeStepButton("»", 10, "big", "Faster by 1.0x", false));

  refreshControls();
}

async function requestWakeLock() {
  if (!("wakeLock" in navigator)) return;
  try {
    wakeLock = await navigator.wakeLock.request("screen");
  } catch {}
}

document.addEventListener("visibilitychange", () => {
  if (wakeLock && document.visibilityState === "visible") requestWakeLock();
});

// -------------------------------------------------
// Keep the control bar pinned to the screen while the
// user pinch-zooms the content in/out.
// -------------------------------------------------

function pinControls() {
  const vv = window.visualViewport;
  if (!vv) return;
  const scale = vv.scale || 1;
  const t = `translate(${vv.offsetLeft}px, ${vv.offsetTop}px) scale(${1 / scale})`;
  controls.style.transform = t;
  controls.style.transformOrigin = "top left";
  if (typeof searchBar !== "undefined") {
    searchBar.style.transform = t;
    searchBar.style.transformOrigin = "top left";
  }
}

if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", () => {
    pinControls();
    updateLayout();
  });
  window.visualViewport.addEventListener("scroll", pinControls);
}

window.addEventListener("resize", updateLayout);

// -------------------------------------------------
// SEARCH (find text within the sloka lines, jump to
// the matching line, and step through matches)
// -------------------------------------------------

const searchBar = document.createElement("div");
searchBar.id = "searchBar";

const searchInput = document.createElement("input");
searchInput.type = "text";
searchInput.placeholder = "Search (Tamil or English)...";
searchInput.autocomplete = "off";
searchInput.autocapitalize = "off";
searchInput.spellcheck = false;
searchInput.setAttribute("aria-label", "Search sloka text");

const searchUpBtn = document.createElement("button");
searchUpBtn.textContent = "\u25B2"; // ▲
searchUpBtn.setAttribute("aria-label", "Previous match");
searchUpBtn.disabled = true;

const searchDownBtn = document.createElement("button");
searchDownBtn.textContent = "\u25BC"; // ▼
searchDownBtn.setAttribute("aria-label", "Next match");
searchDownBtn.disabled = true;

const searchCount = document.createElement("span");
searchCount.className = "search-count";

searchBar.appendChild(searchInput);
searchBar.appendChild(searchUpBtn);
searchBar.appendChild(searchDownBtn);
searchBar.appendChild(searchCount);
document.body.appendChild(searchBar);

// -------------------------------------------------
// Tamil -> Latin transliteration + phonetic folding.
//
// Two separate steps, deliberately:
//
//   1. transliterateTamil() produces a FAITHFUL Latin form
//      ("thiruppukazh" for the Tamil), keeping long vowels,
//      doubled consonants and digraphs intact.
//   2. foldPhonetic() squashes all the ways the same sound gets
//      spelled in English, so "thiruppugazh", "tiruppukal" and
//      "thiruppukazh" all reduce to "tirupukal".
//
// The SAME fold is applied to the page text and to whatever the
// user types - that is what makes matching symmetric. The old code
// folded only the page text and compared it against the raw query,
// so "muruka" matched but "murugan", "kandhar", "bhakthi" and
// "thiruppugazh" did not. That was the erratic behaviour.
//
// This mirrors the scheme used to build the home-page search index.
// -------------------------------------------------

const TA_CONSONANTS = {
  "க": "ka", "ங": "nga", "ச": "sa", "ஜ": "ja", "ஞ": "nya",
  "ட": "ta", "ண": "na", "த": "tha", "ந": "na", "ன": "na",
  "ப": "pa", "ம": "ma", "ய": "ya", "ர": "ra", "ற": "ra",
  "ல": "la", "ள": "la", "ழ": "zha", "வ": "va",
  "ஶ": "sha", "ஷ": "sha", "ஸ": "sa", "ஹ": "ha"
};
const TA_INDEP_VOWELS = {
  "அ": "a", "ஆ": "aa", "இ": "i", "ஈ": "ii",
  "உ": "u", "ஊ": "uu", "எ": "e", "ஏ": "ee", "ஐ": "ai",
  "ஒ": "o", "ஓ": "oo", "ஔ": "au", "ஃ": "h"
};
const TA_VOWEL_SIGNS = {
  "ா": "aa", "ி": "i", "ீ": "ii", "ு": "u", "ூ": "uu",
  "ெ": "e", "ே": "ee", "ை": "ai", "ொ": "o", "ோ": "oo", "ௌ": "au"
};
const TA_PULLI = "்";

function transliterateTamil(str) {
  let out = "";
  const n = str.length;
  let i = 0;
  while (i < n) {
    const ch = str[i];
    const base = TA_CONSONANTS[ch];
    if (base) {
      const cons = base.slice(0, -1); // drop the inherent "a"
      const next = str[i + 1];
      if (next === TA_PULLI) {
        // Consonant with no vowel (pulli). Emit it as-is and let
        // foldPhonetic() collapse any doubling later. The old code
        // deleted it when the next letter matched, even across a
        // space, which merged two words into one and lost a letter.
        out += cons;
        i += 2;
        continue;
      }
      if (next !== undefined && TA_VOWEL_SIGNS[next]) {
        out += cons + TA_VOWEL_SIGNS[next];
        i += 2;
        continue;
      }
      out += base;
      i += 1;
      continue;
    }
    if (TA_INDEP_VOWELS[ch]) {
      out += TA_INDEP_VOWELS[ch];
      i += 1;
      continue;
    }
    if (TA_VOWEL_SIGNS[ch] || ch === TA_PULLI) {
      // stray combining mark with no preceding consonant - ignore
      i += 1;
      continue;
    }
    out += ch.toLowerCase();
    i += 1;
  }
  return out;
}

// Spellings that stand for the same sound. Order matters: the longer
// digraphs are applied first, then the single-letter table.
const PH_DIGRAPHS = [
  ["ksh", "ks"], ["bh", "p"], ["ph", "p"], ["dh", "t"], ["th", "t"],
  ["gh", "k"], ["kh", "k"], ["ch", "s"], ["sh", "s"], ["zh", "l"],
  ["ny", "n"], ["ae", "e"], ["ou", "au"]
];
// Deliberately NOT in the list above:
//   "ng" -> "n"  : the text spells the nasal cluster "ngk" ("pangkayam"),
//                  but people type "panga". Letting the g -> k rule below
//                  handle it lands both on "pankayam". Folding "ng" first
//                  would turn the typed "panga" into "pana" and miss.
//   "nj" -> "n"  : the j -> s rule already lands "panju" on "pansu", which
//                  is what the text ("panysu" via nya) folds to.
const PH_SINGLES = {
  b: "p", d: "t", g: "k", c: "s", j: "s", z: "l", w: "v", q: "k", x: "k", f: "p"
};

function foldPhonetic(str) {
  let s = str.toLowerCase();
  // Strip the accents/macrons the Sanskrit pages use (A, I, U, H...).
  s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
  // Drop everything that is not a letter or digit - spaces, dots and
  // the "......" padding in the sloka text - so a word split in the
  // source never blocks a match.
  s = s.replace(/[^a-z0-9]/g, "");
  for (let i = 0; i < PH_DIGRAPHS.length; i++) {
    s = s.split(PH_DIGRAPHS[i][0]).join(PH_DIGRAPHS[i][1]);
  }
  s = s.replace(/[a-z]/g, (c) => PH_SINGLES[c] || c);
  // Collapse repeated characters: doubled consonants (pp, tt, nn) and
  // long vowels written double (aa, ee, ii, oo, uu).
  s = s.replace(/(.)\1+/g, "$1");
  // The Tamil clusters RRA and NRA come out of the transliteration as
  // "rr" / "nr" (collapsing to "r" / "nr" just above), but they SOUND
  // like "tr" / "ndr" and that is how people type them - "vetrivel",
  // "kundru", "ondru". Folding "tr" -> "r" after the collapse lands the
  // typed and the transliterated form on the same key. Runs after the
  // collapse so "vettrivel" reduces to "vetrivel" first.
  s = s.replace(/tr/g, "r");
  // A trailing "y" is just how the final short i often gets written
  // ("Ganapathy", "Sivakumary").
  s = s.replace(/y$/, "i");
  s = s.replace(/(.)\1+/g, "$1");
  return s;
}

// English spells the Tamil long u and the long o the same way ("oo"):
// "roopini" for ரூபிணி but "kooyil" for கோயில். Merging o into u gives a
// looser key that catches both, used as an extra pass so the exact key
// still gets first say. It is only applied to longer queries, since
// merging vowels on a 2-letter query would light up half the page.
function loosenVowels(folded) {
  return folded.replace(/o/g, "u").replace(/(.)\1+/g, "$1");
}

// Page text (Tamil or already-Latin) -> the same folded form that a
// typed query is reduced to.
function phoneticKey(str) {
  return foldPhonetic(transliterateTamil(str));
}

let slokaLines = [];
let searchMatches = [];
let currentMatchIdx = -1;

// Wrap the text between each <BR> in the sloka content with a <span>
// so individual lines can be located and scrolled to. Visually this
// changes nothing (spans are inline and the <br> layout is preserved).
function wrapContentLines() {
  const p = document.querySelector(".content p");
  if (!p) return;
  // Keep the verse exactly as authored.  Everything shown is rendered from
  // this, so switching script never converts an already-converted line.
  if (p._rsOriginalHTML === undefined) p._rsOriginalHTML = p.innerHTML;

  const lang = pageLang();
  document.documentElement.setAttribute("data-rs-lang", lang);
  slokaLines = [];
  const parts = sourceHTML(lang).split(/<BR\s*\/?>/i);
  const frag = document.createDocumentFragment();
  parts.forEach((part, idx) => {
    const span = document.createElement("span");
    span.className = "sloka-line";
    span.innerHTML = part;
    const originalText = span.textContent;
    if (window.RS && RS.translitTree) RS.translitTree(span, lang);
    // search matches what is on screen and what was written
    span._lit = (span.textContent + " " + originalText).toLowerCase();
    span._ph = phoneticKey(originalText);
    span._phLoose = loosenVowels(span._ph);
    span._key = lineKey(originalText);
    frag.appendChild(span);
    slokaLines.push(span);
    if (idx < parts.length - 1) frag.appendChild(document.createElement("br"));
  });
  p.innerHTML = "";
  p.appendChild(frag);
}

/* ------------------------------------------------------------------
   Script switching for the verse itself.
   The picker in the controls bar sets the app-wide preference; a page
   can also be flipped back to its own script just for this visit.
   ------------------------------------------------------------------ */
let pageOverride = null;        // set by "show original", not remembered

function pageLang() {
  if (pageOverride) return pageOverride;
  return window.RS ? RS.getLang() : "ta";
}

function originalHTML() {
  const p = document.querySelector(".content p");
  return p ? (p._rsOriginalHTML !== undefined ? p._rsOriginalHTML : p.innerHTML) : "";
}

/* Pages written in English letters may also carry the same text in
   Devanagari (<template id="rs-dev">).  English readers get the page as
   written; Tamil and Devanagari readers get it from the Devanagari. */
function devSourceHTML() {
  const t = document.getElementById("rs-dev");
  return t ? t.innerHTML : null;
}

// the text the chosen script is rendered from
function sourceHTML(lang) {
  const dev = devSourceHTML();
  if (dev === null) return originalHTML();
  if (lang !== "en") return dev;
  // English keeps a page that was written in English letters exactly as written.
  // A page written in another script (Tamil) has no faithful English of its own,
  // so English is rendered from the Sanskrit like every other script.
  const orig = originalHTML();
  return RS.detectScript(orig.replace(/<[^>]+>/g, " ")) === "en" ? orig : dev;
}

function makeLangPicker() {
  if (!window.RS || !RS.makePicker) return null;
  RS.injectLangCSS();
  const sel = RS.makePicker(function (v) {
    pageOverride = null;
    redrawContent();
  });
  sel.value = pageLang();
  return sel;
}

// A note when the chosen script cannot carry everything the original does.
function updateScriptNote() {
  const content = document.querySelector(".content");
  if (!content || !window.RS) return;
  const old = content.querySelector(".rs-note");
  if (old) old.remove();

  const lang = pageLang();
  const reason = RS.lossReason(sourceHTML(lang).replace(/<[^>]+>/g, " "), lang);
  if (!reason) return;

  const note = document.createElement("div");
  note.className = "rs-note";
  note.setAttribute("data-rs-skip", "");
  note.textContent =
    reason === "svara" ? RS.UI[lang].lossySvara
    : reason === "roman" ? RS.UI[lang].romanNote
    : RS.UI[lang].lossyNote;

  if (reason !== "roman") {
    note.appendChild(document.createTextNode(" "));
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = RS.UI[lang].showOriginal;
    a.onclick = function (e) {
      e.preventDefault();
      pageOverride = RS.detectScript(sourceHTML(lang).replace(/<[^>]+>/g, " "));
      redrawContent();
      return false;
    };
    note.appendChild(a);
  }
  content.insertBefore(note, content.firstChild);
}

function redrawContent() {
  if (langSelect) langSelect.value = pageLang();
  wrapContentLines();
  updateScriptNote();
  buildButtons();
  if (typeof runSearch === "function") runSearch();   // re-match against the new script
  if (typeof updateLayout === "function") updateLayout();
}

function updateSearchCount() {
  if (searchMatches.length) {
    searchCount.textContent = `${currentMatchIdx + 1}/${searchMatches.length}`;
  } else {
    searchCount.textContent = searchInput.value.trim() ? "0/0" : "";
  }
  searchUpBtn.disabled = searchMatches.length === 0;
  searchDownBtn.disabled = searchMatches.length === 0;
}

function goToMatch(idx) {
  if (!searchMatches.length) return;
  currentMatchIdx = (idx + searchMatches.length) % searchMatches.length;
  searchMatches.forEach(el => el.classList.remove("search-match-current"));
  const el = searchMatches[currentMatchIdx];
  el.classList.add("search-match-current");
  el.scrollIntoView({ block: "center", behavior: "auto" });
  updateSearchCount();
}

function runSearch() {
  const raw = searchInput.value.trim();
  const qLit = raw.toLowerCase();
  const qPh = foldPhonetic(raw);
  const qLoose = loosenVowels(qPh);

  slokaLines.forEach(el => el.classList.remove("search-match", "search-match-current"));
  searchMatches = [];
  currentMatchIdx = -1;

  if (!raw) {
    updateSearchCount();
    return;
  }

  // Both passes run on every search and their results are unioned in
  // document order. The old code ran the phonetic pass ONLY when the
  // literal pass came up empty, so one incidental literal hit on a
  // page (an English heading, say) hid every phonetic match on it.
  // The phonetic pass needs 2+ folded characters so a single letter
  // does not light up the whole page.
  slokaLines.forEach(el => {
    const literalHit = el._lit.indexOf(qLit) !== -1;
    const phoneticHit = qPh.length >= 2 && el._ph.indexOf(qPh) !== -1;
    const looseHit = qLoose.length >= 3 && el._phLoose.indexOf(qLoose) !== -1;
    if (literalHit || phoneticHit || looseHit) searchMatches.push(el);
  });

  searchMatches.forEach(el => el.classList.add("search-match"));

  if (searchMatches.length) {
    goToMatch(0);
  } else {
    updateSearchCount();
  }
}

searchInput.addEventListener("input", runSearch);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    if (e.shiftKey) goToMatch(currentMatchIdx - 1);
    else goToMatch(currentMatchIdx + 1);
  }
});
searchUpBtn.addEventListener("click", () => goToMatch(currentMatchIdx - 1));
searchDownBtn.addEventListener("click", () => goToMatch(currentMatchIdx + 1));

// Keep the search bar positioned right below the (variable-height)
// controls bar, and push the content down so nothing sits under it.
function updateLayout() {
  const controlsH = controls.offsetHeight;
  searchBar.style.top = controlsH + "px";
  const searchH = searchBar.offsetHeight;
  const content = document.querySelector(".content");
  if (content) content.style.marginTop = (controlsH + searchH + 20) + "px";
}

// Arriving from the home page's search: the query rides along in the address
// as #q=..., so the page opens with that search already run and the first
// matching line scrolled into view.
function hashParam(name) {
  const m = new RegExp("[#&]" + name + "=([^&]*)").exec(location.hash || "");
  if (!m) return null;
  try { return decodeURIComponent(m[1].replace(/\+/g, " ")); } catch (e) { return null; }
}

function searchFromHash() {
  const q = hashParam("q");
  if (!q) return;
  searchInput.value = q;
  runSearch();
  // A matching line tapped in the home page's results comes as &l=<line>,
  // with &r=<n> when the same line was shown more than once (a refrain):
  // open on that very line instead of the first match.
  const line = hashParam("l");
  if (line) jumpToLine(line, parseInt(hashParam("r"), 10) || 0);
}

// A line as authored, reduced to its letters and digits, so the home page's
// copy of a line and the page's own line compare equal whatever the spacing
// or punctuation.
function lineKey(s) {
  return String(s).normalize("NFC").toLowerCase()
    .replace(/[\s ।॥|.,;:!?'"()\[\]{}\-–—…*~_]+/g, "");
}

function jumpToLine(line, nth) {
  const key = lineKey(line);
  if (!key) return false;
  // the same line first; failing that, a page line holding it (the page keeps
  // a heading and the first verse line together, the index splits them)
  let cands = slokaLines.filter(el => el._key === key);
  if (!cands.length) cands = slokaLines.filter(el => el._key.indexOf(key) !== -1);
  if (!cands.length) return false;          // stay on the first match
  const el = cands[Math.min(nth, cands.length - 1)];
  const idx = searchMatches.indexOf(el);
  if (idx !== -1) {
    goToMatch(idx);
  } else {
    searchMatches.forEach(m => m.classList.remove("search-match-current"));
    el.classList.add("search-match-current");
    el.scrollIntoView({ block: "center", behavior: "auto" });
  }
  return true;
}

let langSelect = null;

window.onload = () => {
  // the script picker sits at the right end of the search row
  langSelect = makeLangPicker();
  if (langSelect) searchBar.appendChild(langSelect);
  wrapContentLines();
  updateScriptNote();
  buildButtons();
  startScroll();
  requestWakeLock();
  pinControls();
  updateLayout();
  searchFromHash();
};

// Coming Back to this page straight from memory skips onload. If the script was
// changed on another page in the meantime, redraw the verse in the saved one.
window.addEventListener("pageshow", (e) => {
  if (langSelect && window.RS && !pageOverride) langSelect.value = RS.getLang();
  if (!e.persisted || pageOverride || !window.RS) return;
  if (document.documentElement.getAttribute("data-rs-lang") !== RS.getLang()) redrawContent();
});

