/* ============================================================
   names.js — proper names for headings and titles
   ------------------------------------------------------------
   Letter-for-letter transliteration is right for a line of verse
   but wrong for a name: ஷீரடி சாய் is "Shirdi Sai", not
   "Shiirati Saay", and பொதுவான ஸ்லோகங்கள் is "Common Slokas".

   Every heading, category and named work is listed here with the
   spelling people actually use.  translit.js checks this table
   first and only falls back to converting letter by letter for
   things not named here — chiefly the Thiruppugazh, Thevaram and
   Thiruvasagam first lines, which have no conventional English
   name and are meant to be read as sounds.

   Key   = the Tamil text exactly as it appears in the app
   en    = English (Latin letters)
   dev   = Devanagari
   te/kn = optional Telugu / Kannada; otherwise made from dev
   ============================================================ */
(function (global) {
  'use strict';
  var N = {};
  function add(map) { for (var k in map) N[k] = map[k]; }

  /* ---------------- categories ---------------- */
  add({
    'விநாயகர்':                 { en: 'Vinayagar',            dev: 'विनायकर्' },
    'முருகன்':                  { en: 'Murugan',              dev: 'मुरुगन्' },
    'சிவபெருமான்':              { en: 'Shiva',                dev: 'शिव' },
    'அம்பாள்':                  { en: 'Ambal',                dev: 'अम्बाळ्' },
    'மஹாவிஷ்ணு':                { en: 'Maha Vishnu',          dev: 'महाविष्णु' },
    'மஹாலட்சுமி':               { en: 'Mahalakshmi',          dev: 'महालक्ष्मी' },
    'ஸ்ரீ ராம்':                { en: 'Sri Rama',             dev: 'श्री राम' },
    'ஹனுமான்':                  { en: 'Hanuman',              dev: 'हनुमान्' },
    'சரஸ்வதி':                  { en: 'Saraswati',            dev: 'सरस्वती' },
    'ஸ்ரீ காஞ்சி மகா பெரியவா':  { en: 'Sri Kanchi Maha Periyava', dev: 'श्री काञ्ची महा पॆरियवा' },
    'ஸ்ரீ லக்ஷ்மி நரசிம்மர்':   { en: 'Sri Lakshmi Narasimhar', dev: 'श्रीलक्ष्मीनृसिंहः' },
    'ஸ்ரீ காலபைரவர்':          { en: 'Sri Kalabhairavar',    dev: 'श्रीकालभैरवः' },
    'ஷீரடி சாய்':               { en: 'Shirdi Sai',           dev: 'शिरडी साईं', te: 'షిర్డీ సాయి', kn: 'ಶಿರಡಿ ಸಾಯಿ' },
    'பொதுவான ஸ்லோகங்கள்':       { en: 'Common Slokas',        dev: 'सामान्य श्लोकाः' },
    'வேதம்':                    { en: 'Vedas',                dev: 'वेदाः' }
  });

  /* ---------------- added stotrams and deities ---------------- */
  add({
    "ஸ்ரீ க்ருஷ்ணர்": { en: "Sri Krishna", dev: "श्रीकृष्णः" },
    "ஐயப்பன்": { en: "Ayyappan", dev: "अय्यप्पः (शास्ता)" },
    "நவக்ரஹங்கள்": { en: "Navagraha", dev: "नवग्रहाः" },
    "குரு — தத்தாத்ரேயர்": { en: "Guru — Dattatreya", dev: "गुरुः — दत्तात्रेयः" },
    "மதுராஷ்டகம்": { en: "Madhurashtakam", dev: "मधुराष्टकम्" },
    "அச்யுதாஷ்டகம்": { en: "Achyutashtakam", dev: "अच्युताष्टकम्" },
    "க்ருஷ்ணாஷ்டகம்": { en: "Krishnashtakam", dev: "कृष्णाष्टकम्" },
    "கோவிந்தாஷ்டகம்": { en: "Govindashtakam", dev: "गोविन्दाष्टकम्" },
    "தாமோதராஷ்டகம்": { en: "Damodarashtakam", dev: "दामोदराष्टकम्" },
    "ஜகந்நாதாஷ்டகம்": { en: "Jagannathashtakam", dev: "जगन्नाथाष्टकम्" },
    "கீதா த்யானம்": { en: "Gita Dhyanam", dev: "गीताध्यानम्" },
    "பகவத் கீதை — 12. பக்தி யோகம்": { en: "Bhagavad Gita — Ch. 12 Bhakti Yoga", dev: "श्रीमद्भगवद्गीता — भक्तियोगः (द्वादशोऽध्यायः)" },
    "பகவத் கீதை — 15. புருஷோத்தம யோகம்": { en: "Bhagavad Gita — Ch. 15 Purushottama Yoga", dev: "श्रीमद्भगवद्गीता — पुरुषोत्तमयोगः (पञ्चदशोऽध्यायः)" },
    "ஶ்ரீ தேவீ கட்கமாலா ஸ்தோத்ரம்": { en: "Sri Devi Khadgamala Stotram", dev: "श्रीदेवी खड्गमालास्तोत्ररत्नम्" },
    "ஶ்ரீ லலிதா த்ரிஶதீ ஸ்தோத்ரம்": { en: "Sri Lalita Trishati Stotram", dev: "श्रीललितात्रिशतीस्तोत्रम्" },
    "ஶ்ரீ காலபைரவாஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Kalabhairava Ashtottara Shatanamavali", dev: "श्रीकालभैरवाष्टोत्तरशतनामावलिः" },
    "நவக்ரஹ ஸ்தோத்ரம்": { en: "Navagraha Stotram", dev: "नवग्रहस्तोत्रम्" },
    "நவக்ரஹ பீடாஹர ஸ்தோத்ரம்": { en: "Navagraha Pidahara Stotram", dev: "नवग्रहपीडाहरस्तोत्रम्" },
    "ஸூர்யாஷ்டகம்": { en: "Surya Ashtakam", dev: "सूर्याष्टकम्" },
    "ருணவிமோசன அங்காரக ஸ்தோத்ரம்": { en: "Runa Vimochana Angaraka Stotram", dev: "ऋणविमोचन अङ्गारकस्तोत्रम्" },
    "தசரத ப்ரோக்த ஶனி ஸ்தோத்ரம்": { en: "Shani Stotram (Dasharatha)", dev: "दशरथप्रोक्तं शनिस्तोत्रम्" },
    "ஶ்ரீ ஐயப்பன் த்யானம் & ஶரண கோஷம்": { en: "Sri Ayyappan Dhyanam & Sharana Ghosham", dev: "श्रीशास्ता ध्यानम्" },
    "ஶ்ரீ ஶாஸ்தா பஞ்சரத்னம்": { en: "Sri Shasta Pancharatnam", dev: "श्रीशास्तापञ्चरत्नम्" },
    "குரு ஸ்தோத்ரம்": { en: "Guru Stotram", dev: "गुरुस्तोत्रम्" },
    "குரு அஷ்டகம்": { en: "Guru Ashtakam", dev: "गुर्वष्टकम्" },
    "குரு பாதுகா ஸ்தோத்ரம்": { en: "Guru Paduka Stotram", dev: "गुरुपादुकास्तोत्रम्" },
    "ஶ்ரீ தக்ஷிணாமூர்த்தி ஸ்தோத்ரம்": { en: "Sri Dakshinamurthy Stotram", dev: "श्रीदक्षिणामूर्तिस्तोत्रम्" },
    "ஶ்ரீ தக்ஷிணாமூர்த்தி ஸஹஸ்ரநாமாவளீ": { en: "Sri Dakshinamurthy Sahasranamavali", dev: "श्रीदक्षिणामूर्तिसहस्रनामावली" },
    "ஶ்ரீ மஹாகணபதி ஸஹஸ்ரநாமாவளீ": { en: "Sri Maha Ganapati Sahasranamavali", dev: "श्रीमहागणपतिसहस्रनामावली" },
    "ஶ்ரீ லக்ஷ்மீ ந்ருஸிம்ஹ பஞ்சரத்னம்": { en: "Sri Lakshmi Narasimha Pancharatnam", dev: "श्रीलक्ष्मीनृसिंहपञ्चरत्नस्तोत्रम्" },
    "ஶ்ரீ ந்ருஸிம்ஹ அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Narasimha Ashtottara Shatanama Stotram", dev: "नृसिंहाष्टोत्तरशतनामस्तोत्रम्" },
    "ஶ்ரீ ந்ருஸிம்ஹ அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Narasimha Ashtottara Shatanamavali", dev: "श्रीनृसिंहाष्टोत्तरशतनामावलिः" },
    "ந்ருஸிம்ஹ மஹாமந்த்ரம்": { en: "Narasimha Maha Mantra", dev: "नृसिंहमहामन्त्रः" },
    "ஶ்ரீ ஸாயி ஸஹஸ்ரநாம ஸ்தோத்ரம்": { en: "Sri Sai Sahasranama Stotram", dev: "श्रीसायिसहस्रनामस्तोत्रम्" },
    "ஶ்ரீ தத்தாத்ரேய ஸ்தோத்ரம்": { en: "Sri Dattatreya Stotram", dev: "श्रीदत्तात्रेयस्तोत्रम्" },
    "கணேஶ புஜங்கம்": { en: "Ganesha Bhujangam", dev: "गणेशभुजङ्गम्" },
    "ஶ்ரீ ஸுப்ரஹ்மண்ய அஷ்டகம் (கராவலம்பம்)": { en: "Sri Subrahmanya Ashtakam (Karavalambam)", dev: "श्रीसुब्रह्मण्याष्टकम् (करावलम्बस्तोत्रम्)" },
    "சந்த்ரஶேகராஷ்டகம்": { en: "Chandrashekharashtakam", dev: "चन्द्रशेखराष्टकम्" },
    "த்வாதஶ ஜ்யோதிர்லிங்க ஸ்தோத்ரம்": { en: "Dvadasha Jyotirlinga Stotram", dev: "द्वादशज्योतिर्लिङ्गस्मरणम्" },
    "ஶிவ மானஸ பூஜா": { en: "Shiva Manasa Puja", dev: "शिवमानसपूजा" },
    "நிர்வாண ஷட்கம்": { en: "Nirvana Shatakam", dev: "निर्वाणषट्कम्" },
    "ருத்ராஷ்டகம்": { en: "Rudrashtakam", dev: "रुद्राष्टकम्" },
    "ஶிவாஷ்டகம்": { en: "Shivashtakam", dev: "शिवाष्टकम्" },
    "ஶிவ தாண்டவ ஸ்தோத்ரம்": { en: "Shiva Tandava Stotram", dev: "शिवताण्डवस्तोत्रम्" },
    "உமா மஹேஶ்வர ஸ்தோத்ரம்": { en: "Uma Maheshwara Stotram", dev: "उमामहेश्वरस्तोत्रम्" },
    "விஶ்வநாதாஷ்டகம்": { en: "Vishwanathashtakam", dev: "विश्वनाथाष्टकम्" },
    "அன்னபூர்ணா ஸ்தோத்ரம்": { en: "Annapurna Stotram", dev: "अन्नपूर्णास्तोत्रम्" },
    "பவானி அஷ்டகம்": { en: "Bhavani Ashtakam", dev: "भवान्यष्टकम्" },
    "தேவி அபராத க்ஷமாபண ஸ்தோத்ரம்": { en: "Devi Aparadha Kshamapana Stotram", dev: "देव्यपराधक्षमापनस्तोत्रम्" },
    "லலிதா பஞ்சரத்னம்": { en: "Lalita Pancharatnam", dev: "ललितापञ्चरत्नम्" },
    "மஹிஷாஸுரமர்தினி ஸ்தோத்ரம்": { en: "Mahishasura Mardini Stotram", dev: "महिषासुरमर्दिनीस्तोत्रम्" },
    "யா தேவீ ஸ்துதி": { en: "Ya Devi Stuti", dev: "या देवी स्तुतिः (देवीमाहात्म्ये)" },
    "தஶாவதார ஸ்தோத்ரம் (ஜயதேவர்)": { en: "Dashavatara Stotram (Jayadeva)", dev: "दशावतारस्तोत्रम् (गीतगोविन्दात्)" },
    "ஶ்ரீ வேங்கடேஶ ஸுப்ரபாதம்": { en: "Sri Venkatesa Suprabhatam", dev: "श्रीवेङ्कटेशसुप्रभातम्" },
    "விஷ்ணு ஷட்பதீ": { en: "Vishnu Shatpadi", dev: "विष्णुषट्पदी" },
    "அஷ்டலக்ஷ்மீ ஸ்தோத்ரம்": { en: "Ashtalakshmi Stotram", dev: "अष्टलक्ष्मीस्तोत्रम्" },
    "ஶ்ரீ ராம ரக்ஷா ஸ்தோத்ரம்": { en: "Sri Rama Raksha Stotram", dev: "श्रीरामरक्षास्तोत्रम्" },
    "ஶ்ரீ ராமசந்த்ர க்ருபாளு (துளஸீதாஸர்)": { en: "Sri Ramachandra Kripalu (Tulsidas)", dev: "श्रीरामचन्द्र कृपालु भजु मन (तुलसीदास)" },
    "ஹனுமான் த்யான ஸ்லோகங்கள்": { en: "Hanuman Dhyana Slokas", dev: "हनुमद्ध्यानश्लोकाः" },
    "ஹனுமத் பஞ்சரத்னம்": { en: "Hanumat Pancharatnam", dev: "हनुमत्पञ्चरत्नम्" },
    "ஸரஸ்வதீ த்வாதஶ நாம ஸ்தோத்ரம்": { en: "Saraswati Dvadasha Nama Stotram", dev: "सरस्वतीद्वादशनामस्तोत्रम्" },
    "ஸரஸ்வதீ த்யான ஸ்லோகங்கள்": { en: "Saraswati Dhyana Slokas", dev: "सरस्वतीध्यानश्लोकाः" },
    "நித்ய ப்ரார்த்தனை (காலை / இரவு ஸ்லோகங்கள்)": { en: "Nitya Prarthana (Daily Prayers)", dev: "नित्यप्रार्थना" },
    "போஜன மந்த்ரம்": { en: "Bhojana Mantra (Prayer before food)", dev: "भोजनमन्त्रः" }
  });

  /* ---------------- group headings ---------------- */
  add({
    'பொதுவானவை':                        { en: 'General',        dev: 'सामान्य' },
    'பஜன் பாடல்கள்':                    { en: 'Bhajans',        dev: 'भजन' },
    'திருமுருகாற்றுப்படை':              { en: 'Thirumurugatrupadai', dev: 'तिरुमुरुगाऱ्ऱुप्पडै' },
    'பாம்பன் குமரகுருதாச சுவாமிகள்':    { en: 'Pamban Kumaragurudasa Swamigal', dev: 'पाम्बन् कुमरगुरुदास स्वामिगळ्' },
    'தேவாரம்':                          { en: 'Thevaram',       dev: 'तेवारम्' },
    'பட்டினத்தார்':                     { en: 'Pattinathar',    dev: 'पट्टिनत्तार्' },
    'வால்மீகி ராமாயணே அயோத்யகாண்ட':     { en: 'Valmiki Ramayana — Ayodhya Kanda', dev: 'वाल्मीकि रामायणे अयोध्याकाण्ड' },
    'திருப்புகழ்':                      { en: 'Thiruppugazh',   dev: 'तिरुप्पुगऴ्' },
    'திருவாசகம்':                       { en: 'Thiruvasagam',   dev: 'तिरुवासगम्' },
    'ஸ்ரீ ருத்ரம்':                     { en: 'Sri Rudram',     dev: 'श्री रुद्रम्' },
    'நாராயணீயம்':                       { en: 'Narayaneeyam',   dev: 'नारायणीयम्' },
    'மேல்பத்தூர் நாராயண பட்டத்திரி':     { en: 'Melpathur Narayana Bhattathiri', dev: 'मेल्पत्तूर् नारायणभट्टतिरि' }
  });

  /* ---------------- collection page labels ---------------- */
  add({
    'வேதம் — முழுத் தொகுப்பு':      { en: 'Vedas — full collection',        dev: 'वेदाः — सम्पूर्ण सङ्ग्रहः' },
    'திருப்புகழ் — முழுத் தொகுப்பு': { en: 'Thiruppugazh — full collection', dev: 'तिरुप्पुगऴ् — सम्पूर्ण सङ्ग्रहः' },
    'தேவாரம் — முழுத் தொகுப்பு':    { en: 'Thevaram — full collection',     dev: 'तेवारम् — सम्पूर्ण सङ्ग्रहः' },
    'திருவாசகம் — முழுத் தொகுப்பு': { en: 'Thiruvasagam — full collection', dev: 'तिरुवासगम् — सम्पूर्ण सङ्ग्रहः' },
    'நாராயணீயம் — முழுத் தொகுப்பு': { en: 'Narayaneeyam — full collection', dev: 'नारायणीयम् — सम्पूर्ण सङ्ग्रहः' },
    'தசகம்':                        { en: 'Dashakam',      dev: 'दशकम्' },
    'தசகம் தேட...':                 { en: 'Search dashakams...', dev: 'दशकम् अन्विष्यताम्...' },
    'பொருந்தும் தசகம் இல்லை':       { en: 'No matching dashakams', dev: 'न किमपि दशकं प्राप्तम्' },
    'முழுத் தொகுப்பைத் திற':        { en: 'Open the full collection',       dev: 'सम्पूर्णं सङ्ग्रहं पश्यतु' },
    'வேதம் — ஸ்லோகத் தொகுப்பு':     { en: 'Vedas — Sukta Collection',       dev: 'वेदाः — सूक्तसङ्ग्रहः' },
    'ரிக் வேதம்':                   { en: 'Rig Veda',      dev: 'ऋग्वेदः' },
    'யஜுர் வேதம்':                  { en: 'Yajur Veda',    dev: 'यजुर्वेदः' },
    'சாம வேதம்':                    { en: 'Sama Veda',     dev: 'सामवेदः' },
    'அதர்வண வேதம்':                 { en: 'Atharva Veda',  dev: 'अथर्ववेदः' },
    'முதல் திருமுறை':               { en: 'First Thirumurai',   dev: 'प्रथम तिरुमुऱै' },
    'இரண்டாம் திருமுறை':            { en: 'Second Thirumurai',  dev: 'द्वितीय तिरुमुऱै' },
    'மூன்றாம் திருமுறை':            { en: 'Third Thirumurai',   dev: 'तृतीय तिरुमुऱै' },
    'நான்காம் திருமுறை':            { en: 'Fourth Thirumurai',  dev: 'चतुर्थ तिरुमुऱै' },
    'ஐந்தாம் திருமுறை':             { en: 'Fifth Thirumurai',   dev: 'पञ्चम तिरुमुऱै' },
    'ஆறாம் திருமுறை':               { en: 'Sixth Thirumurai',   dev: 'षष्ठ तिरुमुऱै' },
    'ஏழாம் திருமுறை':               { en: 'Seventh Thirumurai', dev: 'सप्तम तिरुमुऱै' },
    /* the three Nayanmar whose hymns make up the Thevaram */
    'திருஞானசம்பந்தர்':             { en: 'Thirugnana Sambandar', dev: 'तिरुञानसम्बन्दर्' },
    'திருநாவுக்கரசர்':              { en: 'Thirunavukkarasar (Appar)', dev: 'तिरुनावुक्करसर् (अप्पर्)' },
    'சுந்தரர்':                     { en: 'Sundarar',           dev: 'सुन्दरर्' },
    'பண்':                          { en: 'Pann',               dev: 'पण्' },
    /* the alphabet-range chips on the collection pages */
    'அ - ஓ':                        { en: 'A – O',   dev: 'अ - ओ' },
    'க - கோ':                       { en: 'Ka – Ko', dev: 'क - को' },
    'ச - தோ':                       { en: 'Sa – Tho', dev: 'च - तो' },
    'ந - போ':                       { en: 'Na – Po', dev: 'न - पो' },
    'ம - வே':                       { en: 'Ma – Ve', dev: 'म - वे' },
    'ஆலயம்':                        { en: 'Temple',        dev: 'आलयम्' },
    'ஆலயங்கள்':                     { en: 'Temples',       dev: 'आलयाः' },
    'பதிகம்':                       { en: 'Pathigam',      dev: 'पदिगम्' },
    'பாடல்':                        { en: 'Song',          dev: 'गीतम्' },
    'பாடல்கள்':                     { en: 'Songs',         dev: 'गीतानि' },
    'முழுத் தொகுப்பு':              { en: 'Full collection', dev: 'सम्पूर्ण सङ्ग्रहः' },
    'பொருந்தும் பதிகம் இல்லை':      { en: 'No matching pathigams', dev: 'न किमपि पदिगम् प्राप्तम्' },
    'பொருந்தும் திருப்புகழ் இல்லை': { en: 'No matching songs',     dev: 'न किमपि गीतं प्राप्तम्' },
    'திருப்புகழ் தேட...':           { en: 'Search Thiruppugazh...', dev: 'तिरुप्पुगऴ् अन्विष्यताम्...' },
    'தேவாரம் தேட...':               { en: 'Search Thevaram...',     dev: 'तेवारम् अन्विष्यताम्...' },
    'திருவாசகம் தேட...':            { en: 'Search Thiruvasagam...', dev: 'तिरुवासगम् अन्विष्यताम्...' },
    'முகப்பு':                      { en: 'Home',                   dev: 'मुखपृष्ठम्' }
  });

  /* ---------------- Vinayagar ---------------- */
  add({
    'விநாயகர் அகவல்':                        { en: 'Vinayagar Agaval',                 dev: 'विनायकर् अगवल्' },
    'ஶ்ரீ கணபதி தாளம்':                      { en: 'Sri Ganapati Thalam',              dev: 'श्री गणपति तालम्' },
    'ஶ்ரீ விக்னேஶ்வர ஷோடஶனாம ஸ்தோத்ரம்':     { en: 'Sri Vighneshwara Shodashanama Stotram', dev: 'श्री विघ्नेश्वर षोडशनाम स्तोत्रम्' },
    'பொம்ம பொம்மதா':                         { en: 'Bomma Bommada',                    dev: 'बॊम्म बॊम्मदा' },
    'ஶ்ரீ மஹாகணபதி பூஜா':                    { en: 'Sri Maha Ganapati Puja',           dev: 'श्री महागणपति पूजा' },
    'ஶ்ரீ மஹாகணபதி ஷோடஶோபசார பூஜா':          { en: 'Sri Maha Ganapati Shodashopachara Puja', dev: 'श्री महागणपति षोडशोपचार पूजा' },
    'ஸங்கடஹர சதுர்தீ பூஜா விதாநம்':          { en: 'Sankatahara Chaturthi Puja Vidhanam', dev: 'सङ्कटहर चतुर्थी पूजा विधानम्' }
  });

  /* ---------------- Murugan — named works ---------------- */
  add({
    'கந்தர் ஷஷ்டி கவசம்':                    { en: 'Kandar Sashti Kavasam',            dev: 'कन्दर् षष्टि कवचम्' },
    'கந்த குரு கவசம்':                       { en: 'Kandha Guru Kavasam',              dev: 'कन्द गुरु कवचम्' },
    'கந்தர் அலங்காரம்':                      { en: 'Kandar Alangaram',                 dev: 'कन्दर् अलङ्कारम्' },
    'கந்தர் அநுபூதி':                        { en: 'Kandar Anubhuti',                  dev: 'कन्दर् अनुभूति' },
    'வேல் விருத்தம்':                        { en: 'Vel Viruttam',                     dev: 'वेल् विरुत्तम्' },
    'மயில் விருத்தம்':                       { en: 'Mayil Viruttam',                   dev: 'मयिल् विरुत्तम्' },
    'சேவல் விருத்தம்':                       { en: 'Seval Viruttam',                   dev: 'सेवल् विरुत्तम्' },
    'வேல் மாறல்':                            { en: 'Vel Maral',                        dev: 'वेल् माऱल्' },
    'ஸ்ரீ ஸுப்ரம்மண்ய ப்ரஸன்ன மாலா மந்த்ரம்': { en: 'Sri Subrahmanya Prasanna Mala Mantram', dev: 'श्री सुब्रह्मण्य प्रसन्न माला मन्त्रम्' },
    'ஸ்ரீ சுப்ரமண்ய புஜங்கம்':               { en: 'Sri Subrahmanya Bhujangam',         dev: 'श्री सुब्रह्मण्य भुजङ्गम्' },
    'அடியார்கள் உள்ளத்தில்':                 { en: 'Adiyargal Ullathil',               dev: 'अडियार्गळ् उळ्ळत्तिल्' },
    'அழகு தெய்வமாக வந்து':                   { en: 'Azhagu Deivamaga Vandhu',          dev: 'अऴगु दॆय्वमाग वन्दु' },
    'அன்னை சொற்கு':                          { en: 'Annai Sorku',                      dev: 'अन्नै सॊऱ्कु' },
    'உன்னைத்தான் பாடவந்தேன்':                { en: 'Unnaithan Padavandhen',            dev: 'उन्नैत्तान् पाडवन्देन्' },
    'என்ன கவி பாடினாலும்':                   { en: 'Enna Kavi Padinalum',              dev: 'ऎन्न कवि पाडिनालुम्' },
    'ஓரு தரம் சரவணபவா':                      { en: 'Oru Tharam Saravanabhava',         dev: 'ऒरु तरम् सरवणभव' },
    'கந்தா முருகா வருவாயே':                  { en: 'Kandha Muruga Varuvaye',           dev: 'कन्दा मुरुगा वरुवाये' },
    'காலை இளம் கதிரில்':                     { en: 'Kalai Ilam Kathiril',              dev: 'कालै इळम् कदिरिल्' },
    'கருணை முகங்கள் ஓராறு':                  { en: 'Karunai Mugangal Oraru',           dev: 'करुणै मुगङ्गळ् ओराऱु' },
    'கற்பனை என்றாலும்':                      { en: 'Karpanai Endralum',                dev: 'कऱ्पनै ऎन्ऱालुम्' },
    'குலதெய்வமே உன்னைக் கொண்டாடினேன்':       { en: 'Kuladeivame Unnai Kondadinen',     dev: 'कुलदॆय्वमे उन्नैक् कॊण्डाडिनेन्' },
    'சென்னி குளநகர் வாசன்':                  { en: 'Senni Kulanagar Vasan',            dev: 'चॆन्नि कुळनगर् वासन्' },
    'திருப்புகழைப் பாடப் பாட':               { en: 'Thiruppugazhai Pada Pada',         dev: 'तिरुप्पुगऴैप् पाडप् पाड' },
    'நீயல்லால் தெய்வமில்லை':                 { en: 'Niyallal Deivamillai',             dev: 'नीयल्लाल् दॆय्वमिल्लै' },
    'பழனி என்னும் ஊரிலே':                    { en: 'Pazhani Ennum Urile',              dev: 'पऴनि ऎन्नुम् ऊरिले' },
    'மனதுக்குகந்தது முருகன் ரூபம்':          { en: 'Manathukkuganthathu Murugan Rupam', dev: 'मनदुक्कुगन्ददु मुरुगन् रूपम्' },
    'முத்துக்குமாரனடி அம்மா':                { en: 'Muthukkumaranadi Amma',            dev: 'मुत्तुक्कुमारनडि अम्मा' },
    'முருகா நீ வரவேண்டும்':                  { en: 'Muruga Ni Varavendum',             dev: 'मुरुगा नी वरवेण्डुम्' },
    'முருகனுக்கு அரோகரா':                    { en: 'Muruganukku Arohara',             dev: 'मुरुगनुक्कु अरोहरा' },
    'முருகனை நினை மனமே':                     { en: 'Muruganai Ninai Maname',           dev: 'मुरुगनै निनै मनमे' },
    'வந்து பணிந்தாலும்':                     { en: 'Vandhu Panindhalum',               dev: 'वन्दु पणिन्दालुम्' },
    'வள்ளிக் கணவன் பேரை':                    { en: 'Valli Kanavan Perai',              dev: 'वळ्ळिक् कणवन् पेरै' },
    'வேலவா வேலவா':                           { en: 'Velava Velava',                    dev: 'वेलवा वेलवा' },
    'வேலுண்டு வினையில்லை':                   { en: 'Velundu Vinaiyillai',              dev: 'वेलुण्डु विनैयिल्लै' },
    'ஷண்முக நாயகன்':                         { en: 'Shanmuga Nayagan',                 dev: 'षण्मुख नायगन्' },
    'திருப்பரங்குன்றம்':                     { en: 'Thirupparankundram',               dev: 'तिरुप्परङ्कुन्ऱम्' },
    'திருச்சீரலைவாய்':                       { en: 'Thiruchiralaivai',                 dev: 'तिरुच्चीरलैवाय्' },
    'திருஆவினன்குடி':                        { en: 'Thiru Avinankudi',                 dev: 'तिरु आविनन्कुडि' },
    'திருஏரகம்':                             { en: 'Thiru Eragam',                     dev: 'तिरु एरगम्' },
    'குன்றுதோறாடல்':                         { en: 'Kundruthoradal',                   dev: 'कुन्ऱुदोऱाडल्' },
    'பழமுதிர்சோலை':                          { en: 'Pazhamudircholai',                 dev: 'पऴमुदिर्चोलै' },
    'பஞ்சாமிர்த வண்ணம்':                     { en: 'Panchamirtha Vannam',              dev: 'पञ्चामृत वण्णम्' },
    'பிழை பொறுக்க முறையீடு':                 { en: 'Pizhai Porukka Muraiyidu',         dev: 'पिऴै पॊऱुक्क मुऱैयीडु' },
    'ஸ்ரீமத் பாம்பன் சுவாமிகள் - பந்தம்':    { en: 'Srimath Pamban Swamigal — Pandham', dev: 'श्रीमत् पाम्बन् स्वामिगळ् — पन्दम्' }
  });

  /* ---------------- Shiva ---------------- */
  add({
    'லிங்காஷ்டகம்':                 { en: 'Lingashtakam',              dev: 'लिङ्गाष्टकम्' },
    'அருணாசல அக்ஷரமணமாலை':          { en: 'Arunachala Aksharamanamalai', dev: 'अरुणाचल अक्षरमणमालै' },
    'காலபைரவ அஷ்டகம்':              { en: 'Kalabhairava Ashtakam',     dev: 'कालभैरव अष्टकम्' },
    'சிவ பஞ்சாட்சர ஸ்தோத்திரம்':    { en: 'Shiva Panchakshara Stotram', dev: 'शिव पञ्चाक्षर स्तोत्रम्' },
    'மஹாம்ருத்யுஞ்ஜய ஸ்தோத்ரம்':    { en: 'Maha Mrityunjaya Stotram',  dev: 'महामृत्युञ्जय स्तोत्रम्' },
    'மனமே கணமும் மறவாதே':           { en: 'Maname Kanamum Maravadhe',  dev: 'मनमे कणमुम् मऱवादे' },
    'பித்தாபிறைசூடீ':               { en: 'Pittha Pirai Sudi',         dev: 'पित्ता पिऱैचूडी' },
    'இடரினுந் தளரினும்':            { en: 'Idarinun Thalarinum',       dev: 'इडरिनुन् तळरिनुम्' },
    'இடர் களையும் பதிகம்':          { en: 'Idar Kalaiyum Pathigam',    dev: 'इडर् कळैयुम् पदिगम्' },
    'சொற்றுணை வேதியன்':             { en: 'Sotrunai Vedhiyan',         dev: 'सॊऱ्ऱुणै वेदियन्' },
    'கோளறு பதிகம்':                 { en: 'Kolaru Pathigam',           dev: 'कोळऱु पदिगम्' },
    'தில்லைவாழ் அந்தணர்':           { en: 'Thillaivazh Andhanar',      dev: 'तिल्लैवाऴ् अन्दणर्' },
    'பொன்னார் மேனியனே':             { en: 'Ponnar Meniyane',           dev: 'पॊन्नार् मेनियने' },
    'அவ்வினைக்கிவ்வினை':            { en: 'Avvinaikkivvinai',          dev: 'अव्विनैक्किव्विनै' },
    'வாசி தீரவே':                   { en: 'Vasi Theerave',             dev: 'वासि तीरवे' },
    'திருஏகம்ப மாலை':               { en: 'Thiru Ekamba Malai',        dev: 'तिरु एकम्ब मालै' },
    'பட்டினத்தார் பாடல்கள்':        { en: 'Pattinathar Songs',         dev: 'पट्टिनत्तार् गीतानि' },
    'சிவபுராணம்':                   { en: 'Sivapuranam',               dev: 'शिवपुराणम्' },
    'கீர்த்தித் திரு அகவல்':        { en: 'Keerthi Thiru Agaval',      dev: 'कीर्त्तित् तिरु अगवल्' },
    'திருவண்டப்பகுதி':              { en: 'Thiruvandapaguthi',         dev: 'तिरुवण्डप्पगुदि' },
    'போற்றித்திருவகவல்':            { en: 'Potri Thiruvagaval',        dev: 'पोऱ्ऱित्तिरुवगवल्' },
    'திருச்சதகம்':                  { en: 'Thiruchchathagam',          dev: 'तिरुच्चदगम्' },
    'நீத்தல் விண்ணப்பம்':           { en: 'Neethal Vinnappam',         dev: 'नीत्तल् विण्णप्पम्' },
    'திருவெம்பாவை':                 { en: 'Thiruvempavai',             dev: 'तिरुवॆम्बावै' },
    'திருவம்மானை':                  { en: 'Thiruvammanai',             dev: 'तिरुवम्मानै' },
    'திருப்பொற் சுண்ணம்':           { en: 'Thirupporchunnam',          dev: 'तिरुप्पॊऱ् चुण्णम्' },
    'திருக்கோத்தும்பி':             { en: 'Thirukkothumbi',            dev: 'तिरुक्कोत्तुम्बि' },
    'திருத்தெள்ளேணம்':              { en: 'Thiruthellenam',            dev: 'तिरुत्तॆळ्ळेणम्' },
    'திருச்சாழல்':                  { en: 'Thiruchchazhal',            dev: 'तिरुच्चाऴल्' },
    'திருப்பூவல்லி':                { en: 'Thiruppoovalli',            dev: 'तिरुप्पूवल्लि' },
    'திருவுந்தியார்':               { en: 'Thiruvundhiyar',            dev: 'तिरुवुन्दियार्' },
    'திருத்தோள் நோக்கம்':           { en: 'Thiruthol Nokkam',          dev: 'तिरुत्तोळ् नोक्कम्' },
    'திருப்பொன்னூசல்':              { en: 'Thirupponnusal',            dev: 'तिरुप्पॊन्नूचल्' },
    'அன்னைப்பத்து':                 { en: 'Annaippatthu',              dev: 'अन्नैप्पत्तु' },
    'குயிற்பத்து':                  { en: 'Kuyirpatthu',               dev: 'कुयिऱ्पत्तु' },
    'திருத்தசாங்கம்':               { en: 'Thiruthasangam',            dev: 'तिरुत्तसाङ्गम्' },
    'திருப்பள்ளியெழுச்சி':          { en: 'Thiruppalliyezhuchchi',     dev: 'तिरुप्पळ्ळियॆऴुच्चि' },
    'கோயில் மூத்த திருப்பதிகம்':    { en: 'Koyil Mutha Thiruppathigam', dev: 'कोयिल् मूत्त तिरुप्पदिगम्' },
    'கோயில் திருப்பதிகம்':          { en: 'Koyil Thiruppathigam',      dev: 'कोयिल् तिरुप्पदिगम्' },
    'செத்திலாப் பத்து':             { en: 'Sethilap Patthu',           dev: 'चॆत्तिलाप् पत्तु' },
    'அடைக்கலப் பத்து':              { en: 'Adaikkalap Patthu',         dev: 'अडैक्कलप् पत्तु' },
    'ஆசைப்பத்து':                   { en: 'Asaippatthu',               dev: 'आसैप्पत्तु' },
    'அதிசயப் பத்து':                { en: 'Athisayap Patthu',          dev: 'अदिसयप् पत्तु' },
    'புணர்ச்சிப்பத்து':             { en: 'Punarchchippatthu',         dev: 'पुणर्च्चिप्पत्तु' },
    'வாழாப்பத்து':                  { en: 'Vazhappatthu',              dev: 'वाऴाप्पत्तु' },
    'அருட்பத்து':                   { en: 'Arutpatthu',                dev: 'अरुट्पत्तु' },
    'திருக்கழுக்குன்றப்பதிகம்':     { en: 'Thirukkazhukkundrappathigam', dev: 'तिरुक्कऴुक्कुन्ऱप्पदिगम्' },
    'கண்ட பத்து':                   { en: 'Kanda Patthu',              dev: 'कण्ड पत्तु' },
    'பிரார்த்தனைப் பத்து':          { en: 'Prarthanaip Patthu',        dev: 'प्रार्थनैप् पत्तु' },
    'குழைத்த பத்து':                { en: 'Kuzhaitha Patthu',          dev: 'कुऴैत्त पत्तु' },
    'உயிருண்ணிப்பத்து':             { en: 'Uyirunnippatthu',           dev: 'उयिरुण्णिप्पत्तु' },
    'அச்சப்பத்து':                  { en: 'Achchappatthu',             dev: 'अच्चप्पत्तु' },
    'திருப்பாண்டிப்பதிகம்':         { en: 'Thiruppandippathigam',      dev: 'तिरुप्पाण्डिप्पदिगम्' },
    'பிடித்த பத்து':                { en: 'Pidittha Patthu',           dev: 'पिडित्त पत्तु' },
    'திருவேசறவு':                   { en: 'Thiruvesaravu',             dev: 'तिरुवेसऱवु' },
    'திருப்புலம்பல்':               { en: 'Thiruppulambal',            dev: 'तिरुप्पुलम्बल्' },
    'குலாப்பத்து':                  { en: 'Kulappatthu',               dev: 'कुलाप्पत्तु' },
    'அற்புதப் பத்து':               { en: 'Arputhap Patthu',           dev: 'अऱ्पुदप् पत्तु' },
    'சென்னிப் பத்து':               { en: 'Sennip Patthu',             dev: 'चॆन्निप् पत्तु' },
    'திருவார்த்தை':                 { en: 'Thiruvarthai',              dev: 'तिरुवार्त्तै' },
    'எண்ணப் பதிகம்':                { en: 'Ennap Pathigam',            dev: 'ऎण्णप् पदिगम्' },
    'யாத்திரைப் பத்து':             { en: 'Yathiraip Patthu',          dev: 'यात्तिरैप् पत्तु' },
    'திருப்படை எழுச்சி':            { en: 'Thiruppadai Ezhuchchi',     dev: 'तिरुप्पडै ऎऴुच्चि' },
    'திருவெண்பா':                   { en: 'Thiruvenba',                dev: 'तिरुवॆण्बा' },
    'பண்டாய நான்மறை':               { en: 'Pandaya Nanmarai',          dev: 'पण्डाय नान्मऱै' },
    'திருப்படையாட்சி':              { en: 'Thiruppadaiyatchi',         dev: 'तिरुप्पडैयाट्चि' },
    'ஆனந்த மாலை':                   { en: 'Ananda Malai',              dev: 'आनन्द मालै' },
    'அச்சோ பதிகம்':                 { en: 'Achcho Pathigam',           dev: 'अच्चो पदिगम्' }
  });

  /* ---------------- Ambal ---------------- */
  add({
    'அபிராமி அந்தாதி':              { en: 'Abirami Andhadhi',          dev: 'अभिरामि अन्दादि' },
    'ஸ்ரீ லலிதா ஸஹஸ்ரநாமாவளீ':      { en: 'Sri Lalita Sahasranamavali', dev: 'श्री ललिता सहस्रनामावली' },
    'ஶ்ரீலலிதா சஹஸ்ரநாமம் - தமிழ்':  { en: 'Sri Lalita Sahasranamam — Tamil', dev: 'श्री ललिता सहस्रनामम् — तमिऴ्' },
    'ஶ்ரீ லலிதா சஹஸ்ரநாமம் — ஸம்ஸ்கிருதம்': { en: 'Sri Lalita Sahasranamam — Sanskrit', dev: 'श्री ललिता सहस्रनामम् — संस्कृत',
                                         alt: ['ஶ்ரீலலிதா சஹஸ்ரநாமம் - Sanskrit'] },
    'சௌந்தர்ய லஹரி':                { en: 'Soundarya Lahari',          dev: 'सौन्दर्य लहरी' },
    'திருவகுப்பு':                  { en: 'Thiruvaguppu',              dev: 'तिरुवगुप्पु' },
    'கற்பூர நாயகியே கனகவல்லி':      { en: 'Karpura Nayagiye Kanagavalli', dev: 'कर्पूर नायगिये कनगवल्लि' },
    'மங்கள ரூபிணி':                 { en: 'Mangala Rupini',            dev: 'मङ्गल रूपिणी' },
    'ஶ்ரீ காமாக்ஷீ ஸ்தோத்ரம்':      { en: 'Sri Kamakshi Stotram',      dev: 'श्री कामाक्षी स्तोत्रम्' },
    'ஶ்ரீ துர்கா ஸ்தோத்ரம்':        { en: 'Sri Durga Stotram',         dev: 'श्री दुर्गा स्तोत्रम्' },
    'ஶ்ரீ துர்கா ஸப்தஶ்லோகீ':       { en: 'Sri Durga Saptashloki',     dev: 'श्री दुर्गा सप्तश्लोकी' },
    'ஶ்ரீ மீனாக்ஷீ பஞ்சரத்னம்':     { en: 'Sri Meenakshi Pancharatnam', dev: 'श्री मीनाक्षी पञ्चरत्नम्' },
    'ஸ்ரீ லலிதா நவரத்தின மாலை':     { en: 'Sri Lalita Navaratna Malai', dev: 'श्री ललिता नवरत्न मालै' },
    'அன்னபூரணி பாடல்':              { en: 'Annapurani Song',           dev: 'अन्नपूर्णी गीतम्' },
    'சரணம் அபயாம்பாள்':             { en: 'Saranam Abhayambal',        dev: 'शरणम् अभयाम्बाळ्' },
    'ஸ்ரீசக்ர ராஜ சிம்மாசனேஸ்வரி':  { en: 'Srichakra Raja Simhasaneshwari', dev: 'श्रीचक्र राज सिंहासनेश्वरी' },
    'தேவி நீயே துணை':               { en: 'Devi Niye Thunai',          dev: 'देवि नीये तुणै' }
  });

  /* ---------------- Vishnu, Lakshmi, Rama, Hanuman ---------------- */
  add({
    'ஜகஜ்ஜாலபாலம்':                 { en: 'Jagajjalapalam',            dev: 'जगज्जालपालम्' },
    'ஶ்ரீ ஸுதர்ஶன அஷ்டகம்':         { en: 'Sri Sudarshana Ashtakam',   dev: 'श्री सुदर्शन अष्टकम्' },
    'ஶ்ரீ ரங்கனாதாஷ்டகம்':          { en: 'Sri Ranganathashtakam',     dev: 'श्री रङ्गनाथाष्टकम्' },
    'ஶ்ரீ ஹயக்ரீவ ஸ்தோத்ரம்':       { en: 'Sri Hayagriva Stotram',     dev: 'श्री हयग्रीव स्तोत्रम्' },
    'ஶ்ரீ ஷோடஶபாஹு ந்ருஸிம்ஹாஷ்டகம்': { en: 'Sri Shodashabahu Narasimhashtakam', dev: 'श्री षोडशबाहु नृसिंहाष्टकम्' },
    'குறை ஒன்றும் இல்லை':           { en: 'Kurai Ondrum Illai',        dev: 'कुऱै ऒन्ऱुम् इल्लै' },
    'பச்சை மா மலை':                 { en: 'Pachchai Ma Malai',         dev: 'पच्चै मा मलै' },
    'திருப்பாவை':                   { en: 'Thiruppavai',               dev: 'तिरुप्पावै' },
    'ப்ரதம ஸர்க':                   { en: 'Prathama Sarga',            dev: 'प्रथम सर्ग' },
    'த்விதீய ஸர்க':                 { en: 'Dvitiya Sarga',             dev: 'द्वितीय सर्ग' },
    'அனுமான் சாலீசா':               { en: 'Hanuman Chalisa',           dev: 'हनुमान् चालीसा' },
    'ஸ்ரீ ஜயபஞ்சகம் துதி':          { en: 'Sri Jaya Panchakam Stuti',  dev: 'श्री जयपञ्चकम् स्तुति' }
  });

  /* ---------------- Kanchi Maha Periyava ---------------- */
  add({
    'அட்க்ஷரப்பாமாலை':                  { en: 'Ashtaksharappamalai',         dev: 'अष्टाक्षरप्पामालै' },
    'பெரியவா அந்தாதி':                  { en: 'Periyava Andhadhi',           dev: 'पॆरियवा अन्दादि' },
    'ஆரோக்கியம் - நல் வாழ்வு பெருக':    { en: 'For health and wellbeing',    dev: 'आरोग्याय शुभजीवनाय च' },
    'ஐஸ்வர்யம் பெருக':                  { en: 'For prosperity',              dev: 'ऐश्वर्यवृद्ध्यर्थम्' },
    'கல்வி - ஞானம் பெருக':              { en: 'For learning and wisdom',     dev: 'विद्यायै ज्ञानाय च' },
    'வேலை - தொழில் முன்னேற்ற':          { en: 'For work and career',         dev: 'कार्यव्यवसायोन्नत्यर्थम्' },
    'திருமணம் நடைபெற':                  { en: 'For marriage',                dev: 'विवाहसिद्ध्यर्थम्' },
    'தாய்மை - பிள்ளைவரம் கிடைக்க':      { en: 'For motherhood and children', dev: 'सन्तानप्राप्त्यर्थम्' },
    'மழை - சுபிக்க்ஷம் பெருக':          { en: 'For rain and plenty',         dev: 'वृष्टये सुभिक्षाय च' },
    'பக்தி பெருக - மோட்ஷம் கிடைக்க':    { en: 'For devotion and liberation', dev: 'भक्तये मोक्षाय च' },
    'என்ன சொல்லி அழைத்தால்':            { en: 'Enna Solli Azhaithal',        dev: 'ऎन्न सॊल्लि अऴैत्ताल्' },
    'விழி கிடைக்குமா':                  { en: 'Vizhi Kidaikkuma',            dev: 'विऴि किडैक्कुमा' }
  });

  /* ---------------- Veda pages ---------------- */
  add({
    'அக்னி சூக்தம்':                  { en: 'Agni Suktam',            dev: 'अग्निसूक्तम्' },
    'புருஷ சூக்தம்':                  { en: 'Purusha Suktam',         dev: 'पुरुषसूक्तम्' },
    'ஸ்ரீ சூக்தம்':                   { en: 'Sri Suktam',             dev: 'श्रीसूक्तम्' },
    'தேவீ சூக்தம்':                   { en: 'Devi Suktam',            dev: 'देवीसूक्तम्' },
    'நாஸதீய சூக்தம்':                 { en: 'Nasadiya Suktam',        dev: 'नासदीयसूक्तम्' },
    'மன்யு சூக்தம்':                  { en: 'Manyu Suktam',           dev: 'मन्युसूक्तम्' },
    'பாக்ய சூக்தம்':                  { en: 'Bhagya Suktam',          dev: 'भाग्यसूक्तम्' },
    'சாந்தி மந்திரங்கள்':             { en: 'Shanti Mantras',         dev: 'शान्तिमन्त्राः' },
    'சாந்தி மந்திரம்':                { en: 'Shanti Mantra',          dev: 'शान्तिमन्त्रः' },
    'ஸ்ரீ ருத்ரம் — நமகம்':           { en: 'Sri Rudram — Namakam',   dev: 'श्रीरुद्रप्रश्नः (नमकम्)' },
    'சமகம்':                          { en: 'Chamakam',               dev: 'चमकप्रश्नः' },
    'நாராயண சூக்தம்':                 { en: 'Narayana Suktam',        dev: 'नारायणसूक्तम्' },
    'துர்கா சூக்தம்':                 { en: 'Durga Suktam',           dev: 'दुर्गासूक्तम्' },
    'மேதா சூக்தம்':                   { en: 'Medha Suktam',           dev: 'मेधासूक्तम्' },
    'மந்திர புஷ்பம்':                 { en: 'Mantra Pushpam',         dev: 'मन्त्रपुष्पम्' },
    'புருஷ சூக்தம் — சுக்ல யஜுர்':    { en: 'Purusha Suktam — Shukla Yajur', dev: 'पुरुषसूक्तम् (शुक्लयजुर्वेदीयम्)' },
    'நான்கு வேதங்களின் முதல் மந்திரங்கள்': { en: 'First Mantras of the Four Vedas', dev: 'चतुर्वेदाद्यमन्त्राः' },
    'கணபதி அதர்வசீர்ஷம்':             { en: 'Ganapati Atharvashirsha', dev: 'गणपत्यथर्वशीर्षम्' },
    'கோஷ்ட சூக்தம்':                  { en: 'Goshtha Suktam',         dev: 'गोष्ठसूक्तम्' }
  });

  /* ---------------- titles written in English on the home page ----------------
     alt = the text exactly as it is written in the page, when it differs from en */
  add({
    'ஸ்ரீ விக்ன ராஜம் பஜே':              { en: 'Sri Vighna Rajam Bhaje', dev: 'श्री विघ्नराजं भजे' },
    'கணேச பஞ்சரத்னம்':                  { en: 'Ganesha Pancharatnam', dev: 'गणेश पञ्चरत्नम्' },
    'கணபதி ஆரத்தி':                     { en: 'Ganapati Aarti', dev: 'गणपति आरती' },
    'ருண விமோசன ஸ்தோத்திரம்':           { en: 'Runa Vimochana Stotram', dev: 'ऋणविमोचन स्तोत्रम्' },
    'ஸங்கட நாசன ஸ்தோத்திரம்':           { en: 'Sankata Nasana Stotram', dev: 'सङ्कटनाशन स्तोत्रम्' },
    'கணபதி அதர்வசீர்ஷ மந்திரம்':        { en: 'Ganapati Atharvashirsha Mantram', dev: 'गणपति अथर्वशीर्ष मन्त्रम्' },
    'பில்வாஷ்டகம்':                     { en: 'Bilvashtakam', dev: 'बिल्वाष्टकम्' },
    'தாரித்ரிய தஹன ஸ்தோத்திரம்':        { en: 'Daridrya Dahana Stotram', dev: 'दारिद्र्य दहन स्तोत्रम्' },
    'மார்கபந்து ஸ்தோத்திரம்':           { en: 'Margabandhu Stotram', dev: 'मार्गबन्धु स्तोत्रम्' },
    'தோடகாஷ்டகம்':                      { en: 'Totakashtakam', dev: 'तोटकाष्टकम्' },
    'ஶிவ ஸுவர்ணமாலா ஸ்துதி':            { en: 'Shiva Suvarnamala Stuti', dev: 'शिवसुवर्णमालास्तुतिः' },
    'விஷ்ணு ஸஹஸ்ரநாமம்':                { en: 'Vishnu Sahasranamam', dev: 'विष्णुसहस्रनामम्' },
    'ஸ்ரீ நாராயண ஹ்ருதயம்':             { en: 'Sri Narayana Hrudayam', dev: 'श्री नारायण हृदयम्' },
    'ஸ்ரீ ரங்கநாத கத்யம்':              { en: 'Sri Ranganatha Gadyam', dev: 'श्री रङ्गनाथ गद्यम्' },
    'ஸ்ரீ வேங்கடேச ஸ்தோத்திரம்':        { en: 'Sri Venkatesa Stotram', dev: 'श्री वेङ्कटेश स्तोत्रम्' },
    'ஸ்ரீ லக்ஷ்மி நரசிம்ம கராவலம்பம்': { en: 'Sri Lakshmi Narasimha Karavalambam', dev: 'श्री लक्ष्मीनृसिंह करावलम्बस्तोत्रम्' },
    'ஶ்ரீ லலிதா ஸஹஸ்ரநாம ஸ்தோத்ரம்': { en: 'Sri Lalita Sahasranama Stotram', dev: 'श्रीललितासहस्रनामस्तोत्रम्' },
    'ஸ்ரீ லக்ஷ்மி நரசிம்ம கராவலம்பம் (தமிழ்)': { en: 'Sri Lakshmi Narasimha Karavalambam (Tamil)', dev: 'श्री लक्ष्मीनृसिंह करावलम्बम् (तमिऴ्)' },
    'ஸ்ரீ லக்ஷ்மி நரசிம்ம கராவலம்பம் (ஸம்ஸ்கிருதம்)': { en: 'Sri Lakshmi Narasimha Karavalambam (Sanskrit)', dev: 'श्री लक्ष्मीनृसिंह करावलम्बम् (संस्कृतम्)' },
    'ஸ்ரீ லக்ஷ்மி நரசிம்ம கராவலம்பம் (ஆங்கிலம்)': { en: 'Sri Lakshmi Narasimha Karavalambam (English)', dev: 'श्री लक्ष्मीनृसिंह करावलम्बम् (आङ्ग्ल)' },
    'ஹரி பஜன்':                         { en: 'Hari Bhajan', dev: 'हरि भजन' },
    'ருண விமோசன லக்ஷ்மி நரசிம்மர்':     { en: 'Runa Vimochana Lakshmi Narasimhar', dev: 'ऋणविमोचन लक्ष्मीनृसिंह स्तोत्रम्' },
    'கனகதாரா ஸ்தோத்திரம்':              { en: 'Kanakadhara Stotram', dev: 'कनकधारा स्तोत्रम्' },
    'மஹாலக்ஷ்மி அஷ்டகம்':               { en: 'Mahalakshmi Ashtakam', dev: 'महालक्ष्म्यष्टकम्' },
    'ஸ்ரீ மஹாலக்ஷ்மி ஸ்துதி':           { en: 'Sri Mahalakshmi Stuti', dev: 'श्री महालक्ष्मी स्तुति' },
    'ஸ்ரீ லக்ஷ்மி ஹ்ருதயம்':            { en: 'Sri Lakshmi Hrudayam', dev: 'श्री लक्ष्मी हृदयम्' },
    'நாம ராமாயணம்':                     { en: 'Nama Ramayana', dev: 'नाम रामायणम्' },
    'அஸாத்ய ஸாதக ஸ்வாமின்':             { en: 'Asadhya Sadhaka Swamin', dev: 'असाध्य साधक स्वामिन्' },
    'சுந்தர காண்டம் ஸ்லோகம்':           { en: 'Sundara Kandam Verse', dev: 'सुन्दरकाण्ड श्लोकः' },
    'நீல சரஸ்வதி மந்திரம்':             { en: 'Neela Saraswati Mantra', dev: 'नील सरस्वती मन्त्रः' },
    'காகட் ஆரத்தி':                     { en: 'Kakad Aarti', dev: 'काकड आरती' },
    'மத்யான் ஆரத்தி':                   { en: 'Madhyan Aarti', dev: 'मध्यान्ह आरती' },
    'தூப் ஆரத்தி':                      { en: 'Dhoop Aarti', dev: 'धूप आरती' },
    'ஷேஜ் ஆரத்தி':                      { en: 'Shej Aarti', dev: 'शेज आरती' },
    'ஸந்தியா வந்தனம்':                  { en: 'Sandhya Vandanam', dev: 'सन्ध्यावन्दनम्' },
    'ஆதித்ய ஹ்ருதயம்':                  { en: 'Aditya Hrudayam', dev: 'आदित्यहृदयम्' },
    'ஹரிவராஸனம்':                       { en: 'Harivarasanam', dev: 'हरिवरासनम्' }
  });

  /* ---------------- Vinayagar & Murugan additions (2026-09) ---------------- */
  add({
    "ஶ்ரீ விக்னேஶ்வர அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Vighneshvara Ashtottara Shatanamavali (108 names)", dev: "श्रीविघ्नेश्वराष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ விக்னேஶ்வர அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Vighneshvara Ashtottara Shatanama Stotram", dev: "श्रीविघ्नेश्वराष्टोत्तरशतनामस्तोत्रम्" },
    "ஶ்ரீ கணேஶாஷ்டகம்": { en: "Sri Ganeshashtakam", dev: "श्रीगणेशाष्टकम्" },
    "ஶ்ரீ கணபதி மங்களாஷ்டகம்": { en: "Sri Ganapati Mangalashtakam", dev: "श्रीगणपतिमङ्गलाष्टकम्" },
    "மஹாகணபதி ஸ்தோத்ரம்": { en: "Maha Ganapati Stotram", dev: "महागणपतिस्तोत्रम्" },
    "ஶ்ரீ ஸுப்ரஹ்மண்ய அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Subrahmanya Ashtottara Shatanamavali (108 names)", dev: "श्रीसुब्रह्मण्याष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ ஸுப்ரஹ்மண்ய அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Subrahmanya Ashtottara Shatanama Stotram", dev: "श्रीसुब्रह्मण्याष्टोत्तरशतनामस्तोत्रम्" },
    "ஶ்ரீ ஸுப்ரஹ்மண்ய பஞ்சரத்னம்": { en: "Sri Subrahmanya Pancharatnam", dev: "श्रीसुब्रह्मण्यपञ्चरत्नम्" },
    "ப்ரஜ்ஞா விவர்தன கார்த்திகேய ஸ்தோத்ரம்": { en: "Prajna Vivardhana Karttikeya Stotram", dev: "प्रज्ञाविवर्धनकार्त्तिकेयस्तोत्रम्" },
    "சண்முக கவசம்": { en: "Shanmuga Kavasam", dev: "षण्मुख कवचम्" },
    "குமாரஸ்தவம்": { en: "Kumarastavam", dev: "कुमारस्तवम्" },
    "ஸ்ரீமத் பாம்பன் குமரகுருதாச சுவாமிகள் அருளியது": { en: "by Srimath Pamban Kumaragurudasa Swamigal", dev: "श्रीमत् पाम्बन् कुमरगुरुदास स्वामिगळ् अरुळियदु" }
  });

  /* ---------------- Saraswati additions (2026-09) ---------------- */
  add({
    "ஶ்ரீ ஸரஸ்வதீ அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Saraswati Ashtottara Shatanamavali (108 names)", dev: "श्रीसरस्वत्यष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ ஸரஸ்வதீ அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Saraswati Ashtottara Shatanama Stotram", dev: "श्रीसरस्वत्यष्टोत्तरशतनामस्तोत्रम्" },
    "ஸரஸ்வதீ ஸ்தோத்ரம் (அகஸ்த்ய க்ருதம்)": { en: "Saraswati Stotram (by Agastya)", dev: "सरस्वतीस्तोत्रम् (अगस्त्यमुनिप्रोक्तम्)" },
    "ஶாரதா ப்ரார்த்தனா": { en: "Sharada Prarthana", dev: "शारदाप्रार्थना" },
    "ஶாரதா புஜங்க ப்ரயாதாஷ்டகம்": { en: "Sharada Bhujanga Prayata Ashtakam", dev: "शारदाभुजङ्गप्रयाताष्टकम्" },
    "ஸரஸ்வதீ ஸ்தோத்ரம் (ப்ருஹஸ்பதி க்ருதம்)": { en: "Saraswati Stotram (by Brihaspati)", dev: "सरस्वतीस्तोत्रम् (बृहस्पतिविरचितम्)" },
    "ஸித்த ஸரஸ்வதீ ஸ்தோத்ரம் (ப்ரஹ்ம க்ருதம்)": { en: "Siddha Saraswati Stotram (by Brahma)", dev: "सिद्धसरस्वतीस्तोत्रम् (ब्रह्मविरचितम्)" },
    "வாணீ ஸ்தவனம் (யாஜ்ஞவல்க்ய க்ருதம்)": { en: "Vani Stavanam (by Yajnavalkya)", dev: "वाणीस्तवनम् (याज्ञवल्क्यकृतम्)" },
    "ஶ்ரீ ஸரஸ்வதீ ஸஹஸ்ரநாம ஸ்தோத்ரம்": { en: "Sri Saraswati Sahasranama Stotram", dev: "श्रीसरस्वतीसहस्रनामस्तोत्रम्" },
    "சகலகலாவல்லி மாலை": { en: "Sakalakalavalli Malai", dev: "सकलकलावल्लि मालै" },
    "சரஸ்வதி அந்தாதி": { en: "Saraswathi Anthathi", dev: "सरस्वती अन्दादि" }
  });

  /* ---------------- Mahalakshmi additions (2026-09) ---------------- */
  add({
    "ஶ்ரீ லக்ஷ்மீ அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Lakshmi Ashtottara Shatanamavali (108 names)", dev: "श्रीलक्ष्म्यष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ லக்ஷ்மீ அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Lakshmi Ashtottara Shatanama Stotram", dev: "श्रीलक्ष्म्यष्टोत्तरशतनामस्तोत्रम्" },
    "ஶ்ரீ லக்ஷ்மீ ஸ்தோத்ரம் (இந்த்ர க்ருதம்)": { en: "Sri Lakshmi Stotram (by Indra, Vishnu Purana)", dev: "श्रीलक्ष्मीस्तोत्रम् (इन्द्रकृतम्)" },
    "ஶ்ரீ லக்ஷ்மீ ஸ்தோத்ரம் (அகஸ்த்ய க்ருதம்)": { en: "Sri Lakshmi Stotram (by Agastya)", dev: "श्रीलक्ष्मीस्तोत्रम् (अगस्त्यरचितम्)" },
    "ஶ்ரீ ஸ்துதி (வேதாந்த தேஶிகர்)": { en: "Sri Stuti (Vedanta Desika)", dev: "श्रीस्तुतिः (वेदान्तदेशिकविरचिता)" },
    "ஶ்ரீ லக்ஷ்மீ ஸஹஸ்ரநாம ஸ்தோத்ரம்": { en: "Sri Lakshmi Sahasranama Stotram", dev: "श्रीलक्ष्मीसहस्रनामस्तोत्रम्" }
  });


  /* ---------------- new deities and archanas (2026-09-25) ---------------- */
  add({
    "ஸ்ரீ வேங்கடேஶ்வரர்": { en: "Sri Venkateswara", dev: "श्रीवेङ्कटेश्वरः" },
    "ஸ்ரீ துர்கை": { en: "Sri Durga", dev: "श्रीदुर्गा" },
    "ஸ்ரீ தன்வந்தரி": { en: "Sri Dhanvantari", dev: "श्रीधन्वन्तरिः" },
    "ஸ்ரீ துளசி": { en: "Sri Tulasi", dev: "श्रीतुलसी" },
    "ஶ்ரீ வேங்கடேஶ ப்ரபத்தி": { en: "Sri Venkatesa Prapatti", dev: "श्रीवेङ्कटेशप्रपत्तिः" },
    "ஶ்ரீ வேங்கடேஶ மங்களாஶாஸனம்": { en: "Sri Venkatesa Mangalasasanam", dev: "श्रीवेङ्कटेशमङ्गलाशासनम्" },
    "ஶ்ரீ வேங்கடேஶ அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Venkatesa Ashtottara Shatanamavali (108 names)", dev: "श्रीवेङ्कटेशाष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ வேங்கடேஶ கராவலம்ப ஸ்தோத்ரம்": { en: "Sri Venkatesa Karavalamba Stotram", dev: "श्रीवेङ्कटेशकरावलम्बस्तोत्रम्" },
    "ஶ்ரீ வேங்கடேஶாஷ்டகம்": { en: "Sri Venkatesa Ashtakam", dev: "श्रीवेङ्कटेशाष्टकम्" },
    "ஶ்ரீ வேங்கடேஶ த்வாதஶ நாம ஸ்தோத்ரம்": { en: "Sri Venkatesa Dvadasha Nama Stotram", dev: "श्रीवेङ्कटेशद्वादशनामस्तोत्रम्" },
    "ஶ்ரீ துர்கா அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Durga Ashtottara Shatanamavali (108 names)", dev: "श्रीदुर्गाष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ துர்கா அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Durga Ashtottara Shatanama Stotram", dev: "श्रीदुर्गाष्टोत्तरशतनामस्तोत्रम्" },
    "ஶ்ரீ துர்கா த்வாத்ரிம்ஶந்நாமாவளீ (32 நாமங்கள்)": { en: "Sri Durga Dvatrimshan Namavali (32 names)", dev: "श्रीदुर्गाद्वात्रिंशन्नामावलिः" },
    "ஶ்ரீ துர்கா ஆபதுத்தாராஷ்டகம்": { en: "Sri Durga Apaduddhara Ashtakam", dev: "श्रीदुर्गापदुद्धाराष्टकम्" },
    "ஶ்ரீ துர்கா பஞ்சரத்னம் (மஹா பெரியவா)": { en: "Sri Durga Pancharatnam (Kanchi Maha Periyava)", dev: "श्रीदुर्गापञ्चरत्नम्" },
    "ஶ்ரீ தன்வந்தரி அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Dhanvantari Ashtottara Shatanamavali (108 names)", dev: "श्रीधन्वन्तर्यष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ தன்வந்தரி அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Dhanvantari Ashtottara Shatanama Stotram", dev: "श्रीधन्वन्तर्यष्टोत्तरशतनामस्तोत्रम्" },
    "ஶ்ரீ துளஸீ ஸ்தோத்ரம்": { en: "Sri Tulasi Stotram", dev: "श्रीतुलसीस्तोत्रम्" },
    "ஶ்ரீ துளஸீ அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Tulasi Ashtottara Shatanamavali (108 names)", dev: "श्रीतुलस्यष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ துளஸீ அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Tulasi Ashtottara Shatanama Stotram", dev: "श्रीतुलस्यष्टोत्तरशतनामस्तोत्रम्" },
    "ஶ்ரீ துளஸீ கவசம்": { en: "Sri Tulasi Kavacham", dev: "श्रीतुलसीकवचम्" },
    "ஶ்ரீ ஶிவ அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Shiva Ashtottara Shatanamavali (108 names)", dev: "श्रीशिवाष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ ஶிவ அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Shiva Ashtottara Shatanama Stotram", dev: "श्रीशिवाष्टोत्तरशतनामस्तोत्रम्" },
    "ஶிவ மஹிம்ந ஸ்தோத்ரம் (புஷ்பதந்தர்)": { en: "Shiva Mahimna Stotram (Pushpadanta)", dev: "शिवमहिम्नःस्तोत्रम् (पुष्पदन्तविरचितम्)" },
    "அர்தநாரீஶ்வர ஸ்தோத்ரம்": { en: "Ardhanarishvara Stotram (Adi Shankara)", dev: "अर्धनारीश्वराष्टकम्" },
    "ஶ்ரீ வைத்யநாதாஷ்டகம்": { en: "Sri Vaidyanathashtakam", dev: "श्रीवैद्यनाथाष्टकम्" },
    "ஶ்ரீ க்ருஷ்ண அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Krishna Ashtottara Shatanamavali (108 names)", dev: "श्रीकृष्णाष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ க்ருஷ்ண அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Krishna Ashtottara Shatanama Stotram", dev: "श्रीकृष्णाष्टोत्तरशतनामस्तोत्रम्" },
    "பஜ கோவிந்தம் (ஆதி ஶங்கரர்)": { en: "Bhaja Govindam (Adi Shankara)", dev: "भजगोविन्दम् (मोहमुद्गरः)" },
    "பால முகுந்தாஷ்டகம்": { en: "Bala Mukundashtakam", dev: "बालमुकुन्दाष्टकम्" },
    "ஶ்ரீ ஆஞ்சநேய அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Anjaneya Ashtottara Shatanamavali (108 names)", dev: "श्रीहनुमदष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ ஆஞ்சநேய அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Anjaneya Ashtottara Shatanama Stotram", dev: "श्रीआञ्जनेयाष्टोत्तरशतनामस्तोत्रम्" },
    "ஶ்ரீ ராம அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Rama Ashtottara Shatanamavali (108 names)", dev: "श्रीरामाष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ ராம அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Rama Ashtottara Shatanama Stotram", dev: "श्रीरामाष्टोत्तरशतनामस्तोत्रम्" },
    "ஶ்ரீ ராமாஷ்டகம் (வ்யாஸர்)": { en: "Sri Ramashtakam (Vyasa)", dev: "श्रीरामाष्टकम् (व्यासविरचितम्)" },
    "ஶ்ரீ ராம ஆபதுத்தாரக ஸ்தோத்ரம்": { en: "Sri Rama Apaduddharaka Stotram", dev: "श्रीरामापदुद्धारकस्तोत्रम्" },
    "ஶ்ரீ லலிதா அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Lalita Ashtottara Shatanamavali (108 names)", dev: "श्रीललिताष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ ராஜராஜேஶ்வரீ அஷ்டகம்": { en: "Sri Rajarajeshwari Ashtakam", dev: "श्रीराजराजेश्वर्यष्टकम्" },
    "ஶிவாபராத க்ஷமாபண ஸ்தோத்ரம்": { en: "Shivaparadha Kshamapana Stotram (Adi Shankara)", dev: "शिवापराधक्षमापणस्तोत्रम्" },
    "சந்த்ர அஷ்டாவிம்ஶதி நாம ஸ்தோத்ரம்": { en: "Chandra Stotram (28 names)", dev: "चन्द्राष्टाविंशतिनामस्तोत्रम्" },
    "புத பஞ்சவிம்ஶதி நாம ஸ்தோத்ரம்": { en: "Budha Stotram (25 names)", dev: "बुधपञ्चविंशतिनामस्तोत्रम्" },
    "ப்ருஹஸ்பதி (குரு) ஸ்தோத்ரம்": { en: "Brihaspati (Guru) Stotram", dev: "बृहस्पतिस्तोत्रम्" },
    "ஶுக்ர சதுர்விம்ஶதி நாம ஸ்தோத்ரம்": { en: "Shukra Stotram (24 names)", dev: "शुक्रचतुर्विंशतिनामस्तोत्रम्" },
    "ராஹு பஞ்சவிம்ஶதி நாம ஸ்தோத்ரம்": { en: "Rahu Stotram (25 names)", dev: "राहुपञ्चविंशतिनामस्तोत्रम्" },
    "கேது பஞ்சவிம்ஶதி நாம ஸ்தோத்ரம்": { en: "Ketu Stotram (25 names)", dev: "केतुपञ्चविंशतिनामस्तोत्रम्" },
    "காயத்ரீ மந்த்ரம்": { en: "Gayatri Mantra", dev: "गायत्रीमन्त्रः" },
    "மஹா ம்ருத்யுஞ்ஜய மந்த்ரம்": { en: "Maha Mrityunjaya Mantra", dev: "महामृत्युञ्जयमन्त्रः" },
    "துர்கா ஸூக்தம்": { en: "Durga Suktam", dev: "दुर्गासूक्तम्" },
    "ஶாந்தி மந்த்ரங்கள் (ஸஹ நாவவது · பூர்ணமத:)": { en: "Shanti Mantras (Saha Navavatu · Purnamadah)", dev: "शान्तिमन्त्राः (सह नाववतु · पूर्णमदः)" },
    "ஶாந்தி மந்த்ரங்கள் (பத்ரம் கர்ணேபி:)": { en: "Shanti Mantras (Bhadram Karnebhih)", dev: "शान्तिमन्त्राः (भद्रं कर्णेभिः)" }
  });

  /* ---------------- Surya, Gayatri, Adi Shankara and more (2026-09-26) ---------------- */
  add({
    "ஸ்ரீ ஸூர்ய பகவான்": { en: "Sri Surya Bhagavan", dev: "श्रीसूर्यभगवान्" },
    "ஸ்ரீ காயத்ரீ தேவி": { en: "Sri Gayatri Devi", dev: "श्रीगायत्रीदेवी" },
    "மூக பஞ்சஶதீ": { en: "Mooka Panchashati", dev: "मूकपञ्चशती" },
    "ஸ்ரீ ஆதி ஶங்கரர்": { en: "Sri Adi Shankara", dev: "श्रीआदिशङ्कराचार्यः" },
    "ஸூர்ய நமஸ்கார மந்த்ரங்கள்": { en: "Surya Namaskara Mantras (12 names)", dev: "सूर्यनमस्कारमन्त्राः" },
    "ஶ்ரீ ஸூர்ய அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Surya Ashtottara Shatanamavali (108 names)", dev: "श्रीसूर्याष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ ஸூர்ய அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Surya Ashtottara Shatanama Stotram", dev: "श्रीसूर्याष्टोत्तरशतनामस्तोत्रम्" },
    "ஸூர்ய அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம் (மஹாபாரதம் — தௌம்யர்)": { en: "Surya Ashtottara Shatanama Stotram (Mahabharata — Dhaumya)", dev: "सूर्याष्टोत्तरशतनामस्तोत्रम् (महाभारते धौम्यप्रोक्तम्)" },
    "ஶ்ரீ ஸூர்ய கவசம் (யாஜ்ஞவல்க்யர்)": { en: "Sri Surya Kavacham (Yajnavalkya)", dev: "श्रीसूर्यकवचम् (याज्ञवल्क्यप्रणीतम्)" },
    "ஸூர்ய மண்டல ஸ்தோத்ரம்": { en: "Surya Mandala Stotram", dev: "सूर्यमण्डलस्तोत्रम्" },
    "ஸூர்ய ப்ராத:ஸ்மரண ஸ்தோத்ரம்": { en: "Surya Pratah Smarana Stotram", dev: "सूर्यप्रातःस्मरणस्तोत्रम्" },
    "ஶ்ரீ காயத்ரீ ஸ்தோத்ரம் (தேவீ பாகவதம்)": { en: "Sri Gayatri Stotram (Devi Bhagavatam)", dev: "श्रीगायत्रीस्तोत्रम् (देवीभागवते)" },
    "ஶ்ரீ காயத்ரீ ஸ்தோத்ரம் (வஸிஷ்ட ஸம்ஹிதை)": { en: "Sri Gayatri Stotram (Vasishtha Samhita)", dev: "श्रीगायत्रीस्तोत्रम् (वसिष्ठसंहितायाम्)" },
    "ஶ்ரீ காயத்ரீ அஷ்டகம்": { en: "Sri Gayatri Ashtakam", dev: "श्रीगायत्र्यष्टकम्" },
    "ஶ்ரீ ஶங்கராசார்ய அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Shankaracharya Ashtottara Shatanamavali (108 names)", dev: "श्रीशङ्कराचार्याष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ ஶங்கராசார்ய அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Shankaracharya Ashtottara Shatanama Stotram", dev: "श्रीशङ्कराचार्याष्टोत्तरशतनामस्तोत्रम्" },
    "தேவீ கவசம் (ஸப்தஶதீ)": { en: "Devi Kavacham (Durga Saptashati)", dev: "देवीकवचम् (सप्तशती)" },
    "அர்கலா ஸ்தோத்ரம்": { en: "Argala Stotram", dev: "अर्गलास्तोत्रम्" },
    "கீலக ஸ்தோத்ரம்": { en: "Keelaka Stotram", dev: "कीलकस्तोत्रम्" },
    "ஶ்யாமளா தண்டகம் (காளிதாஸர்)": { en: "Shyamala Dandakam (Kalidasa)", dev: "श्यामलादण्डकम् (कालिदासकृतम्)" },
    "கல்யாண வ்ருஷ்டி ஸ்தவம்": { en: "Kalyana Vrishti Stavam (Adi Shankara)", dev: "कल्याणवृष्टिस्तवः" },
    "த்ரிபுரஸுந்தரீ அஷ்டகம்": { en: "Tripurasundari Ashtakam (Adi Shankara)", dev: "त्रिपुरसुन्दर्यष्टकम्" },
    "கௌரீ தஶகம்": { en: "Gauri Dashakam (Adi Shankara)", dev: "गौरीदशकम्" },
    "மூக பஞ்சஶதீ — ஆர்யா ஶதகம்": { en: "Mooka Panchashati — Arya Shatakam", dev: "मूकपञ्चशती — आर्याशतकम्" },
    "மூக பஞ்சஶதீ — பாதாரவிந்த ஶதகம்": { en: "Mooka Panchashati — Padaravinda Shatakam", dev: "मूकपञ्चशती — पादारविन्दशतकम्" },
    "மூக பஞ்சஶதீ — ஸ்துதி ஶதகம்": { en: "Mooka Panchashati — Stuti Shatakam", dev: "मूकपञ्चशती — स्तुतिशतकम्" },
    "மூக பஞ்சஶதீ — கடாக்ஷ ஶதகம்": { en: "Mooka Panchashati — Kataksha Shatakam", dev: "मूकपञ्चशती — कटाक्षशतकम्" },
    "மூக பஞ்சஶதீ — மந்தஸ்மித ஶதகம்": { en: "Mooka Panchashati — Mandasmita Shatakam", dev: "मूकपञ्चशती — मन्दस्मितशतकम्" },
    "ஶ்ரீ ஶிவ ஸஹஸ்ரநாம ஸ்தோத்ரம் (மஹாபாரதம்)": { en: "Sri Shiva Sahasranama Stotram (Mahabharata)", dev: "श्रीशिवसहस्रनामस्तोत्रम् (महाभारते)" },
    "பாண்டுரங்காஷ்டகம்": { en: "Pandurangashtakam (Adi Shankara)", dev: "पाण्डुरङ्गाष्टकम्" },
    "விஷ்ணு புஜங்க ப்ரயாத ஸ்தோத்ரம்": { en: "Vishnu Bhujanga Prayata Stotram (Adi Shankara)", dev: "विष्णुभुजङ्गप्रयातस्तोत्रम्" },
    "ஏகஶ்லோகீ ராமாயணம்": { en: "Ekashloki Ramayanam", dev: "एकश्लोकि रामायणम्" },
    "காயத்ரீ ராமாயணம்": { en: "Gayatri Ramayanam", dev: "गायत्रीरामायणम्" },
    "ஶ்ரீ ராம புஜங்க ப்ரயாத ஸ்தோத்ரம்": { en: "Sri Rama Bhujanga Prayata Stotram (Adi Shankara)", dev: "श्रीरामभुजङ्गप्रयातस्तोत्रम्" },
    "ஶ்ரீ ஸீதாராம ஸ்தோத்ரம் (ஹனுமத் க்ருதம்)": { en: "Sri Sita Rama Stotram (Hanuman)", dev: "श्रीसीतारामस्तोत्रम् (हनूमत्कृतम्)" },
    "ஶ்ரீ ராம த்வாதஶ நாம ஸ்தோத்ரம்": { en: "Sri Rama Dvadasha Nama Stotram (12 names)", dev: "श्रीरामद्वादशनामस्तोत्रम्" },
    "ஶ்ரீ மஹா பெரியவா அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Maha Periyava Ashtottara Shatanamavali (108 names)", dev: "श्रीचन्द्रशेखरेन्द्रसरस्वत्यष्टोत्तरशतनामावलिः" }
  });
  /* ---------------- Devi Mahatmyam and Siddha Kunjika (2026-09-27) ---------------- */
  add({
    "தேவீ மாஹாத்ம்யம் — 1. மது கைடப வதம்": { en: "Devi Mahatmyam — Ch. 1 Madhu Kaitabha Vadham", dev: "श्रीदुर्गासप्तशती — प्रथमोऽध्यायः (मधुकैटभवधः)" },
    "தேவீ மாஹாத்ம்யம் — 2. மஹிஷாஸுர ஸைன்ய வதம்": { en: "Devi Mahatmyam — Ch. 2 Mahishasura Sainya Vadham", dev: "श्रीदुर्गासप्तशती — द्वितीयोऽध्यायः (महिषासुरसैन्यवधः)" },
    "தேவீ மாஹாத்ம்யம் — 3. மஹிஷாஸுர வதம்": { en: "Devi Mahatmyam — Ch. 3 Mahishasura Vadham", dev: "श्रीदुर्गासप्तशती — तृतीयोऽध्यायः (महिषासुरवधः)" },
    "தேவீ மாஹாத்ம்யம் — 4. ஶக்ராதி ஸ்துதி": { en: "Devi Mahatmyam — Ch. 4 Shakradi Stuti", dev: "श्रीदुर्गासप्तशती — चतुर्थोऽध्यायः (शक्रादिस्तुतिः)" },
    "தேவீ மாஹாத்ம்யம் — 5. தேவீ தூத ஸம்வாதம்": { en: "Devi Mahatmyam — Ch. 5 Devi Duta Samvadam", dev: "श्रीदुर्गासप्तशती — पञ्चमोऽध्यायः (देव्या दूतसंवादः)" },
    "தேவீ மாஹாத்ம்யம் — 6. தூம்ரலோசன வதம்": { en: "Devi Mahatmyam — Ch. 6 Dhumralochana Vadham", dev: "श्रीदुर्गासप्तशती — षष्ठोऽध्यायः (धूम्रलोचनवधः)" },
    "தேவீ மாஹாத்ம்யம் — 7. சண்டமுண்ட வதம்": { en: "Devi Mahatmyam — Ch. 7 Chanda Munda Vadham", dev: "श्रीदुर्गासप्तशती — सप्तमोऽध्यायः (चण्डमुण्डवधः)" },
    "தேவீ மாஹாத்ம்யம் — 8. ரக்தபீஜ வதம்": { en: "Devi Mahatmyam — Ch. 8 Raktabija Vadham", dev: "श्रीदुर्गासप्तशती — अष्टमोऽध्यायः (रक्तबीजवधः)" },
    "தேவீ மாஹாத்ம்யம் — 9. நிஶும்ப வதம்": { en: "Devi Mahatmyam — Ch. 9 Nishumbha Vadham", dev: "श्रीदुर्गासप्तशती — नवमोऽध्यायः (निशुम्भवधः)" },
    "தேவீ மாஹாத்ம்யம் — 10. ஶும்ப வதம்": { en: "Devi Mahatmyam — Ch. 10 Shumbha Vadham", dev: "श्रीदुर्गासप्तशती — दशमोऽध्यायः (शुम्भवधः)" },
    "தேவீ மாஹாத்ம்யம் — 11. நாராயணீ ஸ்துதி": { en: "Devi Mahatmyam — Ch. 11 Narayani Stuti", dev: "श्रीदुर्गासप्तशती — एकादशोऽध्यायः (नारायणीस्तुतिः)" },
    "தேவீ மாஹாத்ம்யம் — 12. பலஸ்துதி": { en: "Devi Mahatmyam — Ch. 12 Phala Stuti", dev: "श्रीदुर्गासप्तशती — द्वादशोऽध्यायः (फलस्तुतिः)" },
    "தேவீ மாஹாத்ம்யம் — 13. ஸுரத வைஶ்ய வரப்ரதானம்": { en: "Devi Mahatmyam — Ch. 13 Suratha Vaishya Varapradanam", dev: "श्रीदुर्गासप्तशती — त्रयोदशोऽध्यायः (सुरथवैश्ययोर्वरप्रदानम्)" },
    "தேவீ மாஹாத்ம்யம் (ஸப்தஶதீ)": { en: "Devi Mahatmyam (Durga Saptashati)", dev: "देवीमाहात्म्यम् (दुर्गासप्तशती)" },
    "ஸித்த குஞ்ஜிகா ஸ்தோத்ரம்": { en: "Siddha Kunjika Stotram", dev: "सिद्धकुञ्जिकास्तोत्रम्" }
  });
  /* ---------------- Bhagavad Gita — all eighteen chapters (2026-09-27) ---------------- */
  add({
    "பகவத் கீதை — 1. அர்ஜுன விஷாத யோகம்": { en: "Bhagavad Gita — Ch. 1 Arjuna Vishada Yoga", dev: "श्रीमद्भगवद्गीता — अर्जुनविषादयोगः (प्रथमोऽध्यायः)" },
    "பகவத் கீதை — 2. ஸாங்க்ய யோகம்": { en: "Bhagavad Gita — Ch. 2 Sankhya Yoga", dev: "श्रीमद्भगवद्गीता — साङ्ख्ययोगः (द्वितीयोऽध्यायः)" },
    "பகவத் கீதை — 3. கர்ம யோகம்": { en: "Bhagavad Gita — Ch. 3 Karma Yoga", dev: "श्रीमद्भगवद्गीता — कर्मयोगः (तृतीयोऽध्यायः)" },
    "பகவத் கீதை — 4. ஜ்ஞான யோகம்": { en: "Bhagavad Gita — Ch. 4 Jnana Yoga", dev: "श्रीमद्भगवद्गीता — ज्ञानयोगः (चतुर्थोऽध्यायः)" },
    "பகவத் கீதை — 5. ஸந்ந்யாஸ யோகம்": { en: "Bhagavad Gita — Ch. 5 Sannyasa Yoga", dev: "श्रीमद्भगवद्गीता — सन्न्यासयोगः (पञ्चमोऽध्यायः)" },
    "பகவத் கீதை — 6. த்யான யோகம்": { en: "Bhagavad Gita — Ch. 6 Dhyana Yoga", dev: "श्रीमद्भगवद्गीता — ध्यानयोगः (षष्ठोऽध्यायः)" },
    "பகவத் கீதை — 7. ஜ்ஞான விஜ்ஞான யோகம்": { en: "Bhagavad Gita — Ch. 7 Jnana Vijnana Yoga", dev: "श्रीमद्भगवद्गीता — ज्ञानविज्ञानयोगः (सप्तमोऽध्यायः)" },
    "பகவத் கீதை — 8. அக்ஷர ப்ரஹ்ம யோகம்": { en: "Bhagavad Gita — Ch. 8 Akshara Brahma Yoga", dev: "श्रीमद्भगवद्गीता — अक्षरब्रह्मयोगः (अष्टमोऽध्यायः)" },
    "பகவத் கீதை — 9. ராஜவித்யா ராஜகுஹ்ய யோகம்": { en: "Bhagavad Gita — Ch. 9 Raja Vidya Raja Guhya Yoga", dev: "श्रीमद्भगवद्गीता — राजविद्याराजगुह्ययोगः (नवमोऽध्यायः)" },
    "பகவத் கீதை — 10. விபூதி யோகம்": { en: "Bhagavad Gita — Ch. 10 Vibhuti Yoga", dev: "श्रीमद्भगवद्गीता — विभूतियोगः (दशमोऽध्यायः)" },
    "பகவத் கீதை — 11. விஶ்வரூப தர்ஶன யோகம்": { en: "Bhagavad Gita — Ch. 11 Vishvarupa Darshana Yoga", dev: "श्रीमद्भगवद्गीता — विश्वरूपदर्शनयोगः (एकादशोऽध्यायः)" },
    "பகவத் கீதை — 13. க்ஷேத்ர க்ஷேத்ரஜ்ஞ விபாக யோகம்": { en: "Bhagavad Gita — Ch. 13 Kshetra Kshetrajna Vibhaga Yoga", dev: "श्रीमद्भगवद्गीता — क्षेत्रक्षेत्रज्ञविभागयोगः (त्रयोदशोऽध्यायः)" },
    "பகவத் கீதை — 14. குணத்ரய விபாக யோகம்": { en: "Bhagavad Gita — Ch. 14 Gunatraya Vibhaga Yoga", dev: "श्रीमद्भगवद्गीता — गुणत्रयविभागयोगः (चतुर्दशोऽध्यायः)" },
    "பகவத் கீதை — 16. தைவாஸுர ஸம்பத் விபாக யோகம்": { en: "Bhagavad Gita — Ch. 16 Daivasura Sampad Vibhaga Yoga", dev: "श्रीमद्भगवद्गीता — दैवासुरसम्पद्विभागयोगः (षोडशोऽध्यायः)" },
    "பகவத் கீதை — 17. ஶ்ரத்தாத்ரய விபாக யோகம்": { en: "Bhagavad Gita — Ch. 17 Shraddhatraya Vibhaga Yoga", dev: "श्रीमद्भगवद्गीता — श्रद्धात्रयविभागयोगः (सप्तदशोऽध्यायः)" },
    "பகவத் கீதை — 18. மோக்ஷ ஸந்ந்யாஸ யோகம்": { en: "Bhagavad Gita — Ch. 18 Moksha Sannyasa Yoga", dev: "श्रीमद्भगवद्गीता — मोक्षसन्न्यासयोगः (अष्टादशोऽध्यायः)" },
    "பகவத் கீதை": { en: "Bhagavad Gita", dev: "श्रीमद्भगवद्गीता" }
  });
  /* ---------------- Shivananda Lahari, Govinda Damodara, Mukunda Mala, Narayana Kavacham, Sankat Mochan (2026-09-27) ---------------- */
  add({
    "ஶிவானந்த லஹரீ (ஆதி ஶங்கரர்)": { en: "Shivananda Lahari (Adi Shankara)", dev: "शिवानन्दलहरी" },
    "ஶ்ரீ கோவிந்த தாமோதர ஸ்தோத்ரம் (பில்வமங்களர்)": { en: "Sri Govinda Damodara Stotram (Bilvamangala)", dev: "श्रीगोविन्ददामोदरस्तोत्रम्" },
    "முகுந்த மாலா (குலசேகர ஆழ்வார்)": { en: "Mukunda Mala (Kulasekhara Azhwar)", dev: "श्रीकुलशेखरनृपतिविरचिता मुकुन्दमाला" },
    "ஶ்ரீ நாராயண கவசம் (ஶ்ரீமத் பாகவதம்)": { en: "Sri Narayana Kavacham (Srimad Bhagavatam 6.8)", dev: "श्रीनारायणकवचम् (श्रीमद्भागवते षष्ठस्कन्धे)" },
    "ஸங்கடமோசன ஹனுமானஷ்டக் (துளஸீதாஸர்)": { en: "Sankat Mochan Hanumanashtak (Tulsidas)", dev: "संकटमोचन हनुमानाष्टक" }
  });
  /* ---------------- Shortcut rows (2026-09-27) ---------------- */
  add({
    "திருப்பள்ளியெழுச்சி (மாணிக்கவாசகர்)": { en: "Thiruppalliyezhuchchi (Manikkavasagar)", dev: "तिरुप्पळ्ळियॆऴुच्चि (माणिक्कवाचकर्)" }
  });
  /* ---------------- Vishnu 108 names, Padma Purana (2026-09-27) ---------------- */
  add({
    "ஶ்ரீ விஷ்ணு அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Vishnu Ashtottara Shatanamavali", dev: "श्रीविष्णोरष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ விஷ்ணு அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Vishnu Ashtottara Shatanama Stotram", dev: "श्रीविष्णोरष्टोत्तरशतनामस्तोत्रम्" }
  });
  /* ---------------- Nalayira Divya Prabandham (2026-09-27) ---------------- */
  add({
    "திருப்பல்லாண்டு (பெரியாழ்வார்)": { en: "Thiruppallandu (Periyazhwar)", dev: "तिरुप्पल्लाण्डु (पॆरियाऴ्वार्)" },
    "திருப்பாவை (ஆண்டாள்)": { en: "Thiruppavai (Andal)", dev: "तिरुप्पावै (आण्डाळ्)" },
    "திருப்பள்ளியெழுச்சி (தொண்டரடிப்பொடி ஆழ்வார்)": { en: "Thiruppalliyezhuchchi (Thondaradippodi Azhwar)", dev: "तिरुप्पळ्ळियॆऴुच्चि (तॊण्डरडिप्पॊडि आऴ्वार्)" },
    "அமலனாதிபிரான் (திருப்பாணாழ்வார்)": { en: "Amalanadhipiran (Thiruppan Azhwar)", dev: "अमलनादिपिरान् (तिरुप्पाणाऴ्वार्)" },
    "கண்ணிநுண் சிறுத்தாம்பு (மதுரகவி ஆழ்வார்)": { en: "Kanninun Siruthambu (Madhurakavi Azhwar)", dev: "कण्णिनुण् चिऱुत्ताम्बु (मधुरकवि आऴ्वार्)" },
    "நாலாயிர திவ்ய ப்ரபந்தம்": { en: "Nalayira Divya Prabandham", dev: "नालायिर दिव्यप्रबन्धम्" }
  });
  /* ---------------- Nalayira Divya Prabandham, full collection (2026-09-27) ---------------- */
  add({
    "நாலாயிர திவ்ய ப்ரபந்தம் — முழுத் தொகுப்பு": { en: "Nalayira Divya Prabandham — full collection", dev: "नालायिर दिव्यप्रबन्धम् — सम्पूर्ण सङ्ग्रहः" },
    "வாரணமாயிரம் (நாச்சியார் திருமொழி)": { en: "Varanamayiram (Nachiyar Thirumozhi)", dev: "वारणमायिरम् (नाच्चियार् तिरुमॊऴि)" },
    "திருமாலை (தொண்டரடிப்பொடி ஆழ்வார்)": { en: "Thirumalai (Thondaradippodi Azhwar)", dev: "तिरुमालै (तॊण्डरडिप्पॊडि आऴ्वार्)" },
    "இராமாநுச நூற்றந்தாதி (திருவரங்கத்தமுதனார்)": { en: "Ramanuja Nootrandhadhi (Thiruvarangathu Amudhanar)", dev: "इरामानुच नूऱ्ऱन्दादि (तिरुवरङ्गत्तमुदनार्)" }
  });
  /* ---------------- Nalayira Divya Prabandham list page (2026-09-27) ---------------- */
  add({
    "நூல் வரிசை": { en: "In order", dev: "क्रमेण" },
    "பகுதி": { en: "sections", dev: "भागाः" },
    "ஆழ்வார்": { en: "Alvar", dev: "आऴ्वार्" },
    "ஆழ்வார்கள்": { en: "Alvars", dev: "आऴ्वार्गळ्" },
    "முதலாயிரம்": { en: "First Thousand", dev: "मुदलायिरम्" },
    "இரண்டாமாயிரம்": { en: "Second Thousand", dev: "इरण्डामायिरम्" },
    "இயற்பா": { en: "Iyarpa", dev: "इयऱ्पा" },
    "நான்காமாயிரம்": { en: "Fourth Thousand", dev: "नान्गामायिरम्" },
    "திருப்பல்லாண்டு": { en: "Thiruppallandu", dev: "तिरुप्पल्लाण्डु" },
    "பெரியாழ்வார் திருமொழி": { en: "Periyazhwar Thirumozhi", dev: "पॆरियाऴ्वार् तिरुमॊऴि" },
    "நாச்சியார் திருமொழி": { en: "Nachiyar Thirumozhi", dev: "नाच्चियार् तिरुमॊऴि" },
    "பெருமாள் திருமொழி": { en: "Perumal Thirumozhi", dev: "पॆरुमाळ् तिरुमॊऴि" },
    "திருச்சந்த விருத்தம்": { en: "Thiruchanda Viruththam", dev: "तिरुच्चन्द विरुत्तम्" },
    "திருமாலை": { en: "Thirumalai", dev: "तिरुमालै" },
    "அமலனாதிபிரான்": { en: "Amalanadhipiran", dev: "अमलनादिपिरान्" },
    "கண்ணிநுண் சிறுத்தாம்பு": { en: "Kanninun Siruthambu", dev: "कण्णिनुण् चिऱुत्ताम्बु" },
    "பெரிய திருமொழி": { en: "Periya Thirumozhi", dev: "पॆरिय तिरुमॊऴि" },
    "திருக்குறுந்தாண்டகம்": { en: "Thirukkurunthandakam", dev: "तिरुक्कुऱुन्दाण्डगम्" },
    "திருநெடுந்தாண்டகம்": { en: "Thirunedunthandakam", dev: "तिरुनॆडुन्दाण्डगम्" },
    "முதல் திருவந்தாதி": { en: "Mudhal Thiruvandhadhi", dev: "मुदल् तिरुवन्दादि" },
    "இரண்டாம் திருவந்தாதி": { en: "Irandam Thiruvandhadhi", dev: "इरण्डाम् तिरुवन्दादि" },
    "மூன்றாம் திருவந்தாதி": { en: "Moonram Thiruvandhadhi", dev: "मूऩ्ऱाम् तिरुवन्दादि" },
    "நான்முகன் திருவந்தாதி": { en: "Nanmugan Thiruvandhadhi", dev: "नान्मुगन् तिरुवन्दादि" },
    "திருவிருத்தம்": { en: "Thiruviruththam", dev: "तिरुविरुत्तम्" },
    "திருவாசிரியம்": { en: "Thiruvasiriyam", dev: "तिरुवासिरियम्" },
    "பெரிய திருவந்தாதி": { en: "Periya Thiruvandhadhi", dev: "पॆरिय तिरुवन्दादि" },
    "திருவெழுகூற்றிருக்கை": { en: "Thiruvezhukutrirukkai", dev: "तिरुवॆऴुगूऱ्ऱिरुक्कै" },
    "சிறிய திருமடல்": { en: "Siriya Thirumadal", dev: "चिऱिय तिरुमडल्" },
    "பெரிய திருமடல்": { en: "Periya Thirumadal", dev: "पॆरिय तिरुमडल्" },
    "திருவாய்மொழி": { en: "Thiruvaimozhi", dev: "तिरुवाय्मॊऴि" },
    "இராமாநுச நூற்றந்தாதி": { en: "Ramanuja Nootrandhadhi", dev: "इरामानुच नूऱ्ऱन्दादि" },
    "பெரியாழ்வார்": { en: "Periyazhwar", dev: "पॆरियाऴ्वार्" },
    "ஆண்டாள்": { en: "Andal", dev: "आण्डाळ्" },
    "குலசேகர ஆழ்வார்": { en: "Kulasekhara Azhwar", dev: "कुलशेखर आऴ्वार्" },
    "திருமழிசை ஆழ்வார்": { en: "Thirumazhisai Azhwar", dev: "तिरुमऴिसै आऴ्वार्" },
    "தொண்டரடிப்பொடியாழ்வார்": { en: "Thondaradippodi Azhwar", dev: "तॊण्डरडिप्पॊडियाऴ्वार्" },
    "திருப்பாணாழ்வார்": { en: "Thiruppan Azhwar", dev: "तिरुप्पाणाऴ्वार्" },
    "மதுரகவி ஆழ்வார்": { en: "Madhurakavi Azhwar", dev: "मधुरकवि आऴ्वार्" },
    "திருமங்கையாழ்வார்": { en: "Thirumangai Azhwar", dev: "तिरुमङ्गैयाऴ्वार्" },
    "பொய்கையாழ்வார்": { en: "Poigai Azhwar", dev: "पॊय्गैयाऴ्वार्" },
    "பூதத்தாழ்வார்": { en: "Bhoothathazhwar", dev: "पूदत्ताऴ्वार्" },
    "பேயாழ்வார்": { en: "Peyazhwar", dev: "पेयाऴ्वार्" },
    "நம்மாழ்வார்": { en: "Nammazhwar", dev: "नम्माऴ्वार्" },
    "திருவரங்கத்தமுதனார்": { en: "Thiruvarangathu Amudhanar", dev: "तिरुवरङ्गत्तमुदनार्" }
  });

  /* ---------------- added 2026-09-29: Thiruvisaippa, Kalivenba, Gita Govindam, stotrams, suktams ---------------- */
  add({
    "திருச்செந்தூர் கந்தர் கலிவெண்பா": { en: "Thiruchendur Kandar Kalivenba", dev: "तिरुच्चॆन्दूर् कन्दर् कलिवॆण्बा" },
    "திருப்பல்லாண்டு (சேந்தனார்)": { en: "Thiruppallandu (Sendanar)", dev: "तिरुप्पल्लाण्डु (सेन्दनार्)" },
    "ஸதாஶிவாஷ்டகம்": { en: "Sadashivashtakam", dev: "सदाशिवाष्टकम्" },
    "ஶிவ ப்ராத:ஸ்மரண ஸ்தோத்ரம்": { en: "Shiva Pratah Smarana Stotram", dev: "शिवप्रातःस्मरणस्तोत्रम्" },
    "நடராஜ ஸ்தோத்ரம் (பதஞ்ஜலி)": { en: "Nataraja Stotram (Patanjali)", dev: "नटराजस्तोत्रम् (पतञ्जलिः)" },
    "ஶிவ புஜங்கம் (ஆதி ஶங்கரர்)": { en: "Shiva Bhujangam (Adi Shankara)", dev: "शिवभुजङ्गम् (आदिशङ्करः)" },
    "அமோக ஶிவ கவசம்": { en: "Amogha Shiva Kavacham", dev: "अमोघशिवकवचम्" },
    "கௌபீன பஞ்சகம் (ஆதி ஶங்கரர்)": { en: "Kaupina Panchakam (Adi Shankara)", dev: "कौपीनपञ्चकम् (आदिशङ्करः)" },
    "திருவிசைப்பா · திருப்பல்லாண்டு": { en: "Thiruvisaippa · Thiruppallandu", dev: "तिरुविसैप्पा · तिरुप्पल्लाण्डु" },
    "திருவிசைப்பா · திருப்பல்லாண்டு — முழுத் தொகுப்பு": { en: "Thiruvisaippa · Thiruppallandu — full collection", dev: "तिरुविसैप्पा · तिरुप्पल्लाण्डु — सम्पूर्ण सङ्ग्रहः" },
    "ஆனந்த லஹரீ (ஆதி ஶங்கரர்)": { en: "Ananda Lahari (Adi Shankara)", dev: "आनन्दलहरी (आदिशङ्करः)" },
    "ஶ்ரீ காமாக்ஷீ ஸுப்ரபாதம்": { en: "Sri Kamakshi Suprabhatam", dev: "श्रीकामाक्षीसुप्रभातम्" },
    "ஶ்ரீ அன்னபூர்ணா அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Annapurna Ashtottara Shatanamavali", dev: "श्रीअन्नपूर्णाष्टोत्तरशतनामावलिः" },
    "ஶ்ரீ அன்னபூர்ணா அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Annapurna Ashtottara Shatanama Stotram", dev: "श्रीअन्नपूर्णाष्टोत्तरशतनामस्तोत्रम्" },
    "ஶ்ரீ கௌரீ அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம்": { en: "Sri Gauri Ashtottara Shatanama Stotram", dev: "श्रीगौर्यष्टोत्तरशतनामस्तोत्रम्" },
    "துர்கா சந்த்ரகலா ஸ்துதி (அப்பய்ய தீக்ஷிதர்)": { en: "Durga Chandrakala Stuti (Appayya Dikshitar)", dev: "दुर्गाचन्द्रकलास्तुतिः (अप्पय्यदीक्षितः)" },
    "பீஷ்ம ஸ்துதி (பாகவதம்)": { en: "Bhishma Stuti (Bhagavatam)", dev: "भीष्मस्तुतिः (भागवतम्)" },
    "குருவாயூரப்பன் பஞ்சரத்னம்": { en: "Guruvayurappan Pancharatnam", dev: "गुरुवातपुरीशपञ्चरत्नम्" },
    "கீத கோவிந்தம் (ஜயதேவர்)": { en: "Gita Govindam (Jayadeva)", dev: "गीतगोविन्दम् (जयदेवः)" },
    "அஷ்டபதி 1 — ப்ரலய பயோதி ஜலே": { en: "Ashtapadi 1 — Pralaya Payodhi Jale", dev: "अष्टपदी १ — प्रलयपयोधिजले" },
    "அஷ்டபதி 2 — ஶ்ரித கமலா குச மண்டல": { en: "Ashtapadi 2 — Shrita Kamala Kucha Mandala", dev: "अष्टपदी २ — श्रितकमलाकुचमण्डल" },
    "அஷ்டபதி 3 — லலித லவங்க லதா": { en: "Ashtapadi 3 — Lalita Lavanga Lata", dev: "अष्टपदी ३ — ललितलवङ्गलता" },
    "அஷ்டபதி 4 — சந்தன சர்சித நீல களேவர": { en: "Ashtapadi 4 — Chandana Charchita Nila Kalevara", dev: "अष्टपदी ४ — चन्दनचर्चितनीलकलेवर" },
    "அஷ்டபதி 5 — ஸஞ்சரத் அதர ஸுதா மதுர த்வனி": { en: "Ashtapadi 5 — Sancharad Adhara Sudha Madhura Dhvani", dev: "अष्टपदी ५ — सञ्चरदधरसुधामधुरध्वनि" },
    "அஷ்டபதி 6 — நிப்ருத நிகுஞ்ஜ க்ருஹம் கதயா": { en: "Ashtapadi 6 — Nibhrita Nikunja Griham Gataya", dev: "अष्टपदी ६ — निभृतनिकुञ्जगृहं गतया" },
    "அஷ்டபதி 7 — மாமியம் சலிதா விலோக்ய": { en: "Ashtapadi 7 — Mamiyam Chalita Vilokya", dev: "अष्टपदी ७ — मामियं चलिता विलोक्य" },
    "அஷ்டபதி 8 — நிந்ததி சந்தனம்": { en: "Ashtapadi 8 — Nindati Chandanam", dev: "अष्टपदी ८ — निन्दति चन्दनम्" },
    "அஷ்டபதி 9 — ஸ்தன விநிஹிதமபி ஹாரமுதாரம்": { en: "Ashtapadi 9 — Stana Vinihitam Api Haram Udaram", dev: "अष्टपदी ९ — स्तनविनिहितमपि हारमुदारम्" },
    "அஷ்டபதி 10 — வஹதி மலய ஸமீரே": { en: "Ashtapadi 10 — Vahati Malaya Samire", dev: "अष्टपदी १० — वहति मलयसमीरे" },
    "அஷ்டபதி 11 — ரதி ஸுக ஸாரே": { en: "Ashtapadi 11 — Rati Sukha Sare", dev: "अष्टपदी ११ — रतिसुखसारे" },
    "அஷ்டபதி 12 — பஶ்யதி திஶி திஶி": { en: "Ashtapadi 12 — Pashyati Dishi Dishi", dev: "अष्टपदी १२ — पश्यति दिशि दिशि" },
    "அஷ்டபதி 13 — கதித ஸமயேபி": { en: "Ashtapadi 13 — Kathita Samaye Api", dev: "अष्टपदी १३ — कथितसमयेऽपि" },
    "அஷ்டபதி 14 — ஸ்மர ஸமரோசித விரசித வேஶா": { en: "Ashtapadi 14 — Smara Samarochita Virachita Vesha", dev: "अष्टपदी १४ — स्मरसमरोचितविरचितवेशा" },
    "அஷ்டபதி 15 — ஸமுதித மதனே": { en: "Ashtapadi 15 — Samudita Madane", dev: "अष्टपदी १५ — समुदितमदने" },
    "அஷ்டபதி 16 — அனில தரல குவலய நயனேன": { en: "Ashtapadi 16 — Anila Tarala Kuvalaya Nayanena", dev: "अष्टपदी १६ — अनिलतरलकुवलयनयनेन" },
    "அஷ்டபதி 17 — ரஜனி ஜனித குரு ஜாகர": { en: "Ashtapadi 17 — Rajani Janita Guru Jagara", dev: "अष्टपदी १७ — रजनिजनितगुरुजागर" },
    "அஷ்டபதி 18 — ஹரிரபிஸரதி": { en: "Ashtapadi 18 — Harir Abhisarati", dev: "अष्टपदी १८ — हरिरभिसरति" },
    "அஷ்டபதி 19 — வதஸி யதி கிஞ்சிதபி": { en: "Ashtapadi 19 — Vadasi Yadi Kinchid Api", dev: "अष्टपदी १९ — वदसि यदि किञ्चिदपि" },
    "அஷ்டபதி 20 — விரசித சாடு வசன ரசனம்": { en: "Ashtapadi 20 — Virachita Chatu Vachana Rachanam", dev: "अष्टपदी २० — विरचितचाटुवचनरचनम्" },
    "அஷ்டபதி 21 — மஞ்ஜுதர குஞ்ஜதல கேலி ஸதனே": { en: "Ashtapadi 21 — Manjutara Kunjatala Keli Sadane", dev: "अष्टपदी २१ — मञ्जुतरकुञ्जतलकेलिसदने" },
    "அஷ்டபதி 22 — ராதா வதன விலோகன": { en: "Ashtapadi 22 — Radha Vadana Vilokana", dev: "अष्टपदी २२ — राधावदनविलोकन" },
    "அஷ்டபதி 23 — கிஶலய ஶயன தலே": { en: "Ashtapadi 23 — Kishalaya Shayana Tale", dev: "अष्टपदी २३ — किशलयशयनतले" },
    "அஷ்டபதி 24 — குரு யதுநந்தன": { en: "Ashtapadi 24 — Kuru Yadunandana", dev: "अष्टपदी २४ — कुरु यदुनन्दन" },
    "ஶ்ரீ ஹயக்ரீவ அஷ்டோத்தர ஶதநாமாவளீ": { en: "Sri Hayagriva Ashtottara Shatanamavali", dev: "श्रीहयग्रीवाष्टोत्तरशतनामावलिः" },
    "ஶ்ரீநிவாஸ கத்யம்": { en: "Srinivasa Gadyam", dev: "श्रीनिवासगद्यम्" },
    "அம்ருத ஸஞ்ஜீவன தன்வந்தரி ஸ்தோத்ரம்": { en: "Amrita Sanjivana Dhanvantari Stotram", dev: "अमृतसञ्जीवनधन्वन्तरिस्तोत्रम्" },
    "பூ சூக்தம்": { en: "Bhu Suktam", dev: "भूसूक्तम्" },
    "நீளா சூக்தம்": { en: "Nila Suktam", dev: "नीलासूक्तम्" },
    "ஶ்ரீ கோதா அஷ்டோத்தர ஶதநாம ஸ்தோத்ரம் (ஆண்டாள்)": { en: "Sri Goda (Andal) Ashtottara Shatanama Stotram", dev: "श्रीगोदाष्टोत्तरशतनामस्तोत्रम्" },
    "ஶாஸ்தா தஶகம்": { en: "Shasta Dashakam", dev: "शास्तादशकम्" },
    "ஹரிஹரபுத்ர அஷ்டோத்தர ஶதநாமாவளீ": { en: "Hariharaputra Ashtottara Shatanamavali", dev: "हरिहरपुत्राष्टोत्तरशतनामावलिः" },
    "ஆயுஷ்ய சூக்தம்": { en: "Ayushya Suktam", dev: "आयुष्यसूक्तम्" },
    "பவமான சூக்தம்": { en: "Pavamana Suktam", dev: "पवमानसूक्तम्" },
    "திருமாளிகைத் தேவர்": { en: "Thirumaligai Thevar", dev: "तिरुमाळिगैत् तेवर्" },
    "சேந்தனார்": { en: "Sendanar", dev: "सेन्दनार्" },
    "கருவூர்த் தேவர்": { en: "Karuvur Thevar", dev: "करुवूर्त् तेवर्" },
    "பூந்துருத்தி நம்பி காடநம்பி": { en: "Poonthuruthi Nambi Kadanambi", dev: "पून्दुरुत्ति नम्बि काडनम्बि" },
    "கண்டராதித்தர்": { en: "Kandaradithar", dev: "कण्डरादित्तर्" },
    "வேணாட்டடிகள்": { en: "Venattadigal", dev: "वेणाट्टडिगळ्" },
    "திருவாலியமுதனார்": { en: "Thiruvaliyamudhanar", dev: "तिरुवालियमुदनार्" },
    "புருடோத்தம நம்பி": { en: "Purushottama Nambi", dev: "पुरुडोत्तम नम्बि" },
    "சேதிராயர்": { en: "Sethirayar", dev: "सेदिरायर्" },
    "ஒன்பதாம் திருமுறை": { en: "Ninth Thirumurai", dev: "नवम तिरुमुऱै" },
    "திருவிசைப்பா": { en: "Thiruvisaippa", dev: "तिरुविसैप्पा" },
    "திருவிசைப்பா தேட...": { en: "Search Thiruvisaippa...", dev: "तिरुविसैप्पा अन्विष्यताम्..." }
  });
  /* ---------------- tab names (home page) ---------------- */
  add({
    'ஸ்ரீ மஹாவிஷ்ணு':          { en: 'Sri MahaVishnu',        dev: 'श्री महाविष्णु' },
    'ஸ்ரீ வேங்கடேஶ்வரர்':      { en: 'Sri Venkateshwara',     dev: 'श्री वेङ्कटेश्वर' },
    'ஸ்ரீ லக்ஷ்மி நரசிம்மர்':   { en: 'Sri Lakshmi Narasimhar', dev: 'श्री लक्ष्मी नरसिंहर्' },
    'ஸ்ரீ க்ருஷ்ணர்':          { en: 'Sri Krishna',           dev: 'श्री कृष्ण' },
    'ஸ்ரீ ராம்':               { en: 'Sri Ram',               dev: 'श्री राम' },
    'ஸ்ரீ துர்கை':             { en: 'Sri Durga',             dev: 'श्री दुर्गा' },
    'திருப்புகழ் — முழுத் தொகுப்பு':   { en: 'Thiruppugazh — Complete Collection',   dev: 'तिरुप्पुगऴ् — सम्पूर्ण संग्रह' },
    'தேவாரம் — முழுத் தொகுப்பு':        { en: 'Thevaram — Complete Collection',       dev: 'तेवारम् — सम्पूर्ण संग्रह' },
    'திருவாசகம் — முழுத் தொகுப்பு':     { en: 'Thiruvasagam — Complete Collection',   dev: 'तिरुवाचकम् — सम्पूर्ण संग्रह' }
  });

  /* ---------------- deity names as shown on the home page ---------------- */
  add({
    'விநாயகர்':                 { en: 'Lord Vigneshwarar',    dev: 'भगवान् विघ्नेश्वर' },
    'முருகன்':                  { en: 'Lord Murugan',         dev: 'भगवान् मुरुगन्' },
    'சிவபெருமான்':              { en: 'Lord Shivan',          dev: 'भगवान् शिवन्' },
    'அம்பாள்':                  { en: 'Ma Devi',              dev: 'माँ देवी' },
    'மஹாவிஷ்ணு':                { en: 'Lord Mahavishnu',      dev: 'भगवान् महाविष्णु' },
    'மஹாலட்சுமி':               { en: 'Ma Mahalakshmi',       dev: 'माँ महालक्ष्मी' },
    'ஸ்ரீ துளசி':               { en: 'Ma Tulasi',            dev: 'माँ तुलसी' },
    'சரஸ்வதி':                  { en: 'Ma Saraswathi',        dev: 'माँ सरस्वती' },
    'ஸ்ரீ காயத்ரீ தேவி':        { en: 'Ma Gayathri Devi',     dev: 'माँ गायत्री देवी' },
    'ஐயப்பன்':                  { en: 'Lord Ayyappan',        dev: 'भगवान् अय्यप्पन्' },
    'ஸ்ரீ தன்வந்தரி':           { en: 'Lord Dhanvantari',     dev: 'भगवान् धन्वन्तरि' },
    'ஸ்ரீ காலபைரவர்':           { en: 'Lord Kalabhairavar',   dev: 'भगवान् कालभैरवर्' },
    'ஹனுமான்':                  { en: 'Lord Hanuman',         dev: 'भगवान् हनुमान्' },
    'நவக்ரஹங்கள்':              { en: 'Navagrahas',           dev: 'नवग्रहाः' },
    'ஸ்ரீ ஸூர்ய பகவான்':        { en: 'Lord Surya Bhagavan',  dev: 'भगवान् सूर्य' },
    'குரு — தத்தாத்ரேயர்':      { en: 'Guru Dattatreya',      dev: 'गुरु दत्तात्रेय' },
    'ஸ்ரீ காஞ்சி மகா பெரியவா':  { en: 'Sri Kanchi Mahaperiyava', dev: 'श्री काञ्ची महापेरियवा' },
    'ஷீரடி சாய்':               { en: 'Sri Shirdi Sai',       dev: 'श्री शिर्डी साई' },
    'பொதுவான ஸ்லோகங்கள்':       { en: 'Common Slokas',        dev: 'सामान्य श्लोकाः' },
    'வேதம் (பொதுவாக ஓதப்படுபவை)': { en: 'Vedas (Commonly recited)', dev: 'वेदाः (सामान्यतः पठ्यन्ते)' }
  });

  global.RS_NAMES = N;
  if (global.RS) global.RS.NAMES = N;
})(typeof window !== 'undefined' ? window : globalThis);

if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.RS_NAMES;
