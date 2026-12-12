/* ============================================================
   translit.js — shared script switcher for ReadSlokas
   ------------------------------------------------------------
   Converts between the three scripts the library is written in:
     ta   தமிழ்        Tamil
     dev  संस्कृतम्     Samaskritam (Devanagari script)
     en   English      Latin letters (sounds, not meaning)
     te   తెలుగు        Telugu
     kn   ಕನ್ನಡ         Kannada

   Telugu and Kannada are built from the Devanagari form: the three
   scripts share one letter layout, so a Devanagari letter moves to
   its Telugu or Kannada twin by a fixed code-point offset.

   These are TRANSLITERATIONS: the same words, different letters.
   Nothing here translates meaning.

   Loaded by home.html, the collection pages and script.js.
   Exposes a single global: RS
   ============================================================ */
(function (global) {
  'use strict';

  var LANGS = ['ta', 'dev', 'te', 'kn', 'en'];
  // scripts produced from the Devanagari form
  var INDIC = { te: 0x0C00, kn: 0x0C80 };

  /* ---------------------------------------------------------
     UI strings for the app's own chrome
     --------------------------------------------------------- */
  var UI = {
    ta: {
      name: 'தமிழ்',
      homeTitle: 'தினசரி ஸ்லோகங்கள்',
      searchPlaceholder: 'ஸ்லோகம் தேட...',
      noResults: 'பொருந்தும் ஸ்லோகங்கள் இல்லை',
      results: 'முடிவுகள்',
      titleHits: 'தலைப்புகளில்',
      textHits: 'பாடல் வரிகளில்',
      searching: 'தேடுகிறது…',
      moreLines: '+ மேலும் %d வரி',
      home: 'முகப்பு',
      menuTitle: 'தெய்வங்கள்',
      favTitle: 'பிடித்தவை',
      favEmpty: 'ஸ்லோகத்தின் அருகிலுள்ள ☆ ஐத் தொடவும் — பிடித்தவை இங்கே தோன்றும்',
      favAdd: 'பிடித்தவையில் சேர்',
      favRemove: 'பிடித்தவையிலிருந்து நீக்கு',
      favOther: 'மற்றவை',
      supportMenu: 'பங்களிக்க விரும்புகிறீர்களா?',
      supportTitle: 'பங்களிக்க விரும்புகிறீர்களா?',
      supportIntro: 'ஒரு நற்காரியத்திற்குப் பங்களிக்க விரும்பினால், தயவுசெய்து அவ்வாறே செய்யுங்கள்.',
      supportAmount: 'தொகையைத் தேர்ந்தெடுக்கவும்',
      supportPay: 'UPI மூலம் செலுத்து',
      supportCopy: 'UPI ID நகலெடு',
      supportCopied: 'நகலெடுக்கப்பட்டது',
      supportHint: 'UPI செயலி திறக்கவில்லை என்றால், ID-ஐ நகலெடுத்து உங்கள் செயலியில் செலுத்தவும்.',
      supportOther: 'பிற வழிகள்',
      supportNone: 'ஆதரவு விவரங்கள் விரைவில் இங்கு இடம்பெறும்.',
      supportThanks: 'மிக்க நன்றி! 🙏',
      causeCowT: 'பசுக்களைப் பாதுகாத்தல் (கோசாலை)',
      causeCowD: 'பசுக்களுக்கு உணவு, இருப்பிடம், அன்பான பராமரிப்பு',
      causeAnnT: 'அன்னதானம்',
      causeAnnD: 'பசித்தவர்களுக்குப் பக்தியுடன் உணவளித்தல்',
      causeTempT: 'தொலைதூரக் கோயில்கள்',
      causeTempD: 'அபிஷேகம், விளக்கெண்ணெய், தூய்மைப்பணி போன்ற அன்றாட தர்மகாரியங்கள்',
      supportClose: 'எந்தத் தொகையும் தர்மகாரியங்களுக்கே பயன்படுத்தப்படும்.',
      supportQrInr: 'இந்தியா (₹) — எந்த UPI செயலியிலும் ஸ்கேன் செய்யவும்',
      supportQrOther: 'பிற நாணயங்கள் — ஸ்கேன் செய்து செலுத்தவும்',
      listsTitle: 'என் பட்டியல்கள்',
      listNew: 'புதிய பட்டியல்',
      listNamePh: 'பட்டியலின் பெயர் (எ.கா. காலை)',
      listAdd: 'ஸ்லோகங்களைச் சேர்',
      listEdit: 'திருத்து',
      listDone: 'முடிந்தது',
      listEmpty: 'பட்டியல்கள் இல்லை. “புதிய பட்டியல்” என்பதைத் தொட்டு, எ.கா. காலை அல்லது மாலை என உருவாக்குங்கள்.',
      listNoItems: 'ஸ்லோகங்கள் இல்லை. “ஸ்லோகங்களைச் சேர்” என்பதைத் தொடுங்கள்.',
      listRename: 'பெயர் மாற்று',
      listDelete: 'பட்டியலை நீக்கு',
      listDeleteAsk: 'இந்தப் பட்டியலை நீக்கவா?',
      listSearchPh: 'ஸ்லோகங்களைத் தேடு',
      listFromFavs: 'பிடித்தவையிலிருந்து',
      listLoading: 'ஏற்றுகிறது…',
      listNoMatch: 'பொருத்தம் இல்லை',
      listClose: 'மூடு',
      listSave: 'சேமி',
      listCancel: 'ரத்து',
      listUp: 'மேலே நகர்த்து',
      listDown: 'கீழே நகர்த்து',
      listRemove: 'நீக்கு',
      listNameNeeded: 'பெயரை உள்ளிடுங்கள்',
      tabGeneral: 'பொது',
      listAddTo: 'பட்டியலில் சேர்',
      openFull: 'முழுத் தொகுப்பைத் திற',
      vedaTitle: 'வேதம் — ஸ்லோகத் தொகுப்பு',
      vedaSearch: 'சூக்தம் தேட...',
      vedaNone: 'பொருந்தும் சூக்தம் இல்லை',
      unit: 'சூக்தம்',
      all: 'அனைத்தும்',
      original: 'மூலம்',
      showOriginal: 'மூல எழுத்தில் காட்டு',
      lossyNote: 'இது எழுத்துமாற்றம். மூலத்தில் உள்ள சில ஒலி வேறுபாடுகள் இங்கு இல்லை.',
      lossySvara: 'இது எழுத்துமாற்றம். ஓதுவதற்கான ஸ்வர அடையாளங்கள் இங்கு இல்லை — மூலத்தைப் பார்க்கவும்.',
      romanNote: 'இப்பக்கம் ஆங்கில எழுத்தில் மட்டுமே உள்ளது.'
    },
    dev: {
      name: 'संस्कृतम्',
      homeTitle: 'दैनिक श्लोकाः',
      searchPlaceholder: 'श्लोकम् अन्विष्यताम्...',
      noResults: 'न किमपि प्राप्तम्',
      results: 'फलानि',
      titleHits: 'शीर्षकेषु',
      textHits: 'पङ्क्तिषु',
      searching: 'अन्विष्यते…',
      moreLines: '+ %d अधिकाः पङ्क्तयः',
      home: 'मुखपृष्ठम्',
      menuTitle: 'देवताः',
      favTitle: 'इष्टानि',
      favEmpty: 'श्लोकस्य पार्श्वे ☆ स्पृशत — इष्टानि अत्र दृश्यन्ते',
      favAdd: 'इष्टेषु योजय',
      favRemove: 'इष्टेभ्यः अपनय',
      favOther: 'अन्यानि',
      supportMenu: 'भवान् योगदानं कर्तुम् इच्छति वा?',
      supportTitle: 'भवान् योगदानं कर्तुम् इच्छति वा?',
      supportIntro: 'यदि भवान् सत्कार्याय योगदानं कर्तुम् इच्छति, तर्हि कृपया तथा कुरुत।',
      supportAmount: 'राशिं चिनुत',
      supportPay: 'UPI द्वारा दानं कुरुत',
      supportCopy: 'UPI ID प्रतिलिपिं कुरुत',
      supportCopied: 'प्रतिलिपिः कृता',
      supportHint: 'यदि UPI आप् न उद्घाटते, तर्हि ID प्रतिलिप्य स्वस्य आप्-मध्ये दानं कुरुत।',
      supportOther: 'अन्ये मार्गाः',
      supportNone: 'साहाय्यविवरणानि शीघ्रम् अत्र दृश्यन्ते।',
      supportThanks: 'धन्यवादः! 🙏',
      causeCowT: 'गोसंरक्षणम् (गोशाला)',
      causeCowD: 'गवां कृते आहारः, आश्रयः, स्नेहपूर्णा परिचर्या च',
      causeAnnT: 'अन्नदानम्',
      causeAnnD: 'बुभुक्षितेभ्यः भक्त्या भोजनदानम्',
      causeTempT: 'दूरस्थदेवालयाः',
      causeTempD: 'अभिषेकः, दीपतैलम्, स्वच्छता इत्यादयः नित्यधर्मकार्याणि',
      supportClose: 'यः कोऽपि राशिः धर्मकार्येभ्य एव उपयुज्यते।',
      supportQrInr: 'भारते (INR) — कस्यापि UPI-ऐप्-द्वारा स्कैन् कुरुत',
      supportQrOther: 'अन्यमुद्राः — स्कैन् कृत्वा ददातु',
      listsTitle: 'मम सूचयः',
      listNew: 'नवीना सूची',
      listNamePh: 'सूचेः नाम (उदा. प्रातः)',
      listAdd: 'स्तोत्राणि योजय',
      listEdit: 'सम्पादय',
      listDone: 'समाप्तम्',
      listEmpty: 'सूचयः न सन्ति। “नवीना सूची” स्पृशत, यथा प्रातः अथवा सायम्।',
      listNoItems: 'स्तोत्राणि न सन्ति। “स्तोत्राणि योजय” स्पृशत।',
      listRename: 'नाम परिवर्तय',
      listDelete: 'सूचीं निष्कासय',
      listDeleteAsk: 'इमां सूचीं निष्कासयेत्?',
      listSearchPh: 'स्तोत्राणि अन्विष्यताम्',
      listFromFavs: 'प्रियेभ्यः',
      listLoading: 'आरोप्यते…',
      listNoMatch: 'मेलनं नास्ति',
      listClose: 'पिधेहि',
      listSave: 'रक्ष',
      listCancel: 'निवर्तय',
      listUp: 'उपरि नय',
      listDown: 'अधः नय',
      listRemove: 'निष्कासय',
      listNameNeeded: 'नाम लिखत',
      tabGeneral: 'सामान्य',
      listAddTo: 'सूचौ योजय',
      openFull: 'सम्पूर्णं सङ्ग्रहं पश्यतु',
      vedaTitle: 'वेदाः — सूक्तसङ्ग्रहः',
      vedaSearch: 'सूक्तम् अन्विष्यताम्...',
      vedaNone: 'न किमपि सूक्तं प्राप्तम्',
      unit: 'सूक्तानि',
      all: 'सर्वम्',
      original: 'मूलम्',
      showOriginal: 'मूललिप्यां दर्श्यताम्',
      lossyNote: 'इदं लिप्यन्तरणम्। मूले विद्यमानाः केचन ध्वनिभेदाः अत्र न सन्ति।',
      lossySvara: 'इदं लिप्यन्तरणम्। स्वरचिह्नानि अत्र न सन्ति — मूलं पश्यतु।',
      romanNote: 'इदं पृष्ठं रोमनलिप्यामेव विद्यते।'
    },
    en: {
      name: 'English',
      homeTitle: 'Daily Slokas',
      searchPlaceholder: 'Search slokas...',
      noResults: 'No matching slokas',
      results: 'results',
      titleHits: 'In titles',
      textHits: 'In the text',
      searching: 'Searching…',
      moreLines: '+ %d more lines',
      home: 'Home',
      menuTitle: 'Deities',
      favTitle: 'Favorites',
      favEmpty: 'Tap the ☆ beside any sloka to keep it here',
      favAdd: 'Add to favorites',
      favRemove: 'Remove from favorites',
      favOther: 'Other',
      supportMenu: 'Want to contribute?',
      supportTitle: 'Want to contribute?',
      supportIntro: 'If you like to contribute for a good cause, please do so.',
      supportAmount: 'Choose an amount',
      supportPay: 'Pay with UPI',
      supportCopy: 'Copy UPI ID',
      supportCopied: 'Copied',
      supportHint: 'If your UPI app does not open, copy the ID and pay from your own app.',
      supportOther: 'Other ways',
      supportNone: 'Support options will appear here soon.',
      supportThanks: 'Thank you! 🙏',
      causeCowT: 'Protecting cows (Goshala)',
      causeCowD: 'Fodder, shelter and loving care for cows',
      causeAnnT: 'Annadhanam',
      causeAnnD: 'Feeding the hungry with devotion',
      causeTempT: 'Remote temples',
      causeTempD: 'Abhishekam, oil for lamps, cleaning and other daily dharmic activities',
      supportClose: 'Any amount would be utilised towards dharmic activities.',
      supportQrInr: 'India (INR) — scan with any UPI app',
      supportQrOther: 'Other currencies — scan to pay',
      listsTitle: 'My lists',
      listNew: 'New list',
      listNamePh: 'List name (e.g. Morning)',
      listAdd: 'Add slokas',
      listEdit: 'Edit',
      listDone: 'Done',
      listEmpty: 'No lists yet. Tap “New list” to make one, for example Morning or Evening.',
      listNoItems: 'No slokas yet. Tap “Add slokas”.',
      listRename: 'Rename',
      listDelete: 'Delete list',
      listDeleteAsk: 'Delete this list?',
      listSearchPh: 'Search slokas',
      listFromFavs: 'From your favourites',
      listLoading: 'Loading…',
      listNoMatch: 'No match',
      listClose: 'Close',
      listSave: 'Save',
      listCancel: 'Cancel',
      listUp: 'Move up',
      listDown: 'Move down',
      listRemove: 'Remove',
      listNameNeeded: 'Please enter a name',
      tabGeneral: 'General',
      listAddTo: 'Add to list',
      openFull: 'Open the full collection',
      vedaTitle: 'Vedas — Sukta Collection',
      vedaSearch: 'Search suktas...',
      vedaNone: 'No matching suktas',
      unit: 'suktas',
      all: 'All',
      original: 'Original',
      showOriginal: 'Show in original script',
      lossyNote: 'This is a transliteration. Some sound distinctions in the original are not shown here.',
      lossySvara: 'This is a transliteration. The svara (chanting) marks are not shown here — see the original.',
      romanNote: 'This page exists only in Latin script.'
    },
    te: {
      name: 'తెలుగు',
      homeTitle: 'నిత్య శ్లోకాలు',
      searchPlaceholder: 'శ్లోకం వెతకండి...',
      noResults: 'సరిపోయే శ్లోకాలు లేవు',
      results: 'ఫలితాలు',
      titleHits: 'శీర్షికల్లో',
      textHits: 'పంక్తుల్లో',
      searching: 'వెతుకుతోంది…',
      moreLines: '+ మరో %d పంక్తులు',
      home: 'ముఖపుట',
      menuTitle: 'దేవతలు',
      favTitle: 'ఇష్టమైనవి',
      favEmpty: 'ఏదైనా శ్లోకం పక్కన ☆ నొక్కితే ఇక్కడ చేరుతుంది',
      favAdd: 'ఇష్టమైన వాటిలో చేర్చు',
      favRemove: 'ఇష్టమైన వాటి నుండి తొలగించు',
      favOther: 'ఇతరాలు',
      supportMenu: 'సహకరించాలనుకుంటున్నారా?',
      supportTitle: 'సహకరించాలనుకుంటున్నారా?',
      supportIntro: 'సత్కార్యానికి సహకరించాలనుకుంటే, దయచేసి అలా చేయండి.',
      supportAmount: 'మొత్తాన్ని ఎంచుకోండి',
      supportPay: 'UPI ద్వారా చెల్లించండి',
      supportCopy: 'UPI ID కాపీ చేయండి',
      supportCopied: 'కాపీ అయింది',
      supportHint: 'UPI యాప్ తెరుచుకోకపోతే, IDని కాపీ చేసి మీ యాప్‌లో చెల్లించండి.',
      supportOther: 'ఇతర మార్గాలు',
      supportNone: 'మద్దతు వివరాలు త్వరలో ఇక్కడ కనిపిస్తాయి.',
      supportThanks: 'ధన్యవాదాలు! 🙏',
      causeCowT: 'గోసంరక్షణ (గోశాల)',
      causeCowD: 'ఆవులకు మేత, ఆశ్రయం, ప్రేమతో కూడిన సంరక్షణ',
      causeAnnT: 'అన్నదానం',
      causeAnnD: 'ఆకలితో ఉన్నవారికి భక్తితో భోజనం',
      causeTempT: 'మారుమూల ఆలయాలు',
      causeTempD: 'అభిషేకం, దీపాల నూనె, శుభ్రత వంటి నిత్య ధార్మిక కార్యక్రమాలు',
      supportClose: 'ఏ మొత్తమైనా ధార్మిక కార్యక్రమాలకే వినియోగించబడుతుంది.',
      supportQrInr: 'భారతదేశం (INR) — ఏదైనా UPI యాప్‌తో స్కాన్ చేయండి',
      supportQrOther: 'ఇతర కరెన్సీలు — స్కాన్ చేసి చెల్లించండి',
      listsTitle: 'నా జాబితాలు',
      listNew: 'కొత్త జాబితా',
      listNamePh: 'జాబితా పేరు (ఉదా. ఉదయం)',
      listAdd: 'శ్లోకాలను చేర్చు',
      listEdit: 'సవరించు',
      listDone: 'పూర్తయింది',
      listEmpty: 'జాబితాలు లేవు. “కొత్త జాబితా” నొక్కి, ఉదా. ఉదయం లేదా సాయంత్రం అని సృష్టించండి.',
      listNoItems: 'శ్లోకాలు లేవు. “శ్లోకాలను చేర్చు” నొక్కండి.',
      listRename: 'పేరు మార్చు',
      listDelete: 'జాబితాను తొలగించు',
      listDeleteAsk: 'ఈ జాబితాను తొలగించాలా?',
      listSearchPh: 'శ్లోకాలను వెతకండి',
      listFromFavs: 'ఇష్టమైనవి నుండి',
      listLoading: 'లోడ్ అవుతోంది…',
      listNoMatch: 'సరిపోలలేదు',
      listClose: 'మూసివేయి',
      listSave: 'సేవ్ చేయి',
      listCancel: 'రద్దు',
      listUp: 'పైకి',
      listDown: 'కిందికి',
      listRemove: 'తొలగించు',
      listNameNeeded: 'పేరు నమోదు చేయండి',
      tabGeneral: 'సాధారణ',
      listAddTo: 'జాబితాలో చేర్చు',
      openFull: 'పూర్తి సంకలనం తెరవండి',
      vedaTitle: 'వేదాలు — సూక్త సంకలనం',
      vedaSearch: 'సూక్తం వెతకండి...',
      vedaNone: 'సరిపోయే సూక్తాలు లేవు',
      unit: 'సూక్తాలు',
      all: 'అన్నీ',
      original: 'మూలం',
      showOriginal: 'మూల లిపిలో చూపించు',
      lossyNote: 'ఇది లిప్యంతరీకరణ. మూలంలోని కొన్ని ధ్వని భేదాలు ఇక్కడ కనిపించవు.',
      lossySvara: 'ఇది లిప్యంతరీకరణ. కొన్ని స్వర గుర్తులు ఇక్కడ కనిపించవు — మూలం చూడండి.',
      romanNote: 'ఈ పేజీ ఆంగ్ల లిపిలో మాత్రమే ఉంది.'
    },
    kn: {
      name: 'ಕನ್ನಡ',
      homeTitle: 'ನಿತ್ಯ ಶ್ಲೋಕಗಳು',
      searchPlaceholder: 'ಶ್ಲೋಕ ಹುಡುಕಿ...',
      noResults: 'ಹೊಂದುವ ಶ್ಲೋಕಗಳಿಲ್ಲ',
      results: 'ಫಲಿತಾಂಶಗಳು',
      titleHits: 'ಶೀರ್ಷಿಕೆಗಳಲ್ಲಿ',
      textHits: 'ಸಾಲುಗಳಲ್ಲಿ',
      searching: 'ಹುಡುಕುತ್ತಿದೆ…',
      moreLines: '+ ಇನ್ನೂ %d ಸಾಲುಗಳು',
      home: 'ಮುಖಪುಟ',
      menuTitle: 'ದೇವತೆಗಳು',
      favTitle: 'ಮೆಚ್ಚಿನವು',
      favEmpty: 'ಯಾವುದೇ ಶ್ಲೋಕದ ಪಕ್ಕದ ☆ ಒತ್ತಿದರೆ ಇಲ್ಲಿ ಸೇರುತ್ತದೆ',
      favAdd: 'ಮೆಚ್ಚಿನವುಗಳಿಗೆ ಸೇರಿಸಿ',
      favRemove: 'ಮೆಚ್ಚಿನವುಗಳಿಂದ ತೆಗೆದುಹಾಕಿ',
      favOther: 'ಇತರೆ',
      supportMenu: 'ಕೊಡುಗೆ ನೀಡಲು ಬಯಸುವಿರಾ?',
      supportTitle: 'ಕೊಡುಗೆ ನೀಡಲು ಬಯಸುವಿರಾ?',
      supportIntro: 'ಸತ್ಕಾರ್ಯಕ್ಕೆ ಕೊಡುಗೆ ನೀಡಲು ಬಯಸಿದರೆ, ದಯವಿಟ್ಟು ಹಾಗೆ ಮಾಡಿ.',
      supportAmount: 'ಮೊತ್ತವನ್ನು ಆರಿಸಿ',
      supportPay: 'UPI ಮೂಲಕ ಪಾವತಿಸಿ',
      supportCopy: 'UPI ID ನಕಲಿಸಿ',
      supportCopied: 'ನಕಲಿಸಲಾಗಿದೆ',
      supportHint: 'UPI ಆ್ಯಪ್ ತೆರೆಯದಿದ್ದರೆ, ID ನಕಲಿಸಿ ನಿಮ್ಮ ಆ್ಯಪ್‌ನಲ್ಲಿ ಪಾವತಿಸಿ.',
      supportOther: 'ಇತರ ಮಾರ್ಗಗಳು',
      supportNone: 'ಬೆಂಬಲ ವಿವರಗಳು ಶೀಘ್ರದಲ್ಲೇ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
      supportThanks: 'ಧನ್ಯವಾದಗಳು! 🙏',
      causeCowT: 'ಗೋಸಂರಕ್ಷಣೆ (ಗೋಶಾಲೆ)',
      causeCowD: 'ಗೋವುಗಳಿಗೆ ಮೇವು, ಆಶ್ರಯ, ಪ್ರೀತಿಯ ಆರೈಕೆ',
      causeAnnT: 'ಅನ್ನದಾನ',
      causeAnnD: 'ಹಸಿದವರಿಗೆ ಭಕ್ತಿಯಿಂದ ಊಟ',
      causeTempT: 'ದೂರದ ದೇವಾಲಯಗಳು',
      causeTempD: 'ಅಭಿಷೇಕ, ದೀಪದ ಎಣ್ಣೆ, ಸ್ವಚ್ಛತೆ ಮುಂತಾದ ನಿತ್ಯ ಧಾರ್ಮಿಕ ಕಾರ್ಯಗಳು',
      supportClose: 'ಯಾವುದೇ ಮೊತ್ತವನ್ನು ಧಾರ್ಮಿಕ ಕಾರ್ಯಗಳಿಗೇ ಬಳಸಲಾಗುವುದು.',
      supportQrInr: 'ಭಾರತ (INR) — ಯಾವುದೇ UPI ಆ್ಯಪ್‌ನಿಂದ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
      supportQrOther: 'ಇತರ ಕರೆನ್ಸಿಗಳು — ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪಾವತಿಸಿ',
      listsTitle: 'ನನ್ನ ಪಟ್ಟಿಗಳು',
      listNew: 'ಹೊಸ ಪಟ್ಟಿ',
      listNamePh: 'ಪಟ್ಟಿಯ ಹೆಸರು (ಉದಾ. ಬೆಳಗ್ಗೆ)',
      listAdd: 'ಶ್ಲೋಕಗಳನ್ನು ಸೇರಿಸಿ',
      listEdit: 'ಸಂಪಾದಿಸಿ',
      listDone: 'ಮುಗಿಯಿತು',
      listEmpty: 'ಪಟ್ಟಿಗಳಿಲ್ಲ. “ಹೊಸ ಪಟ್ಟಿ” ಒತ್ತಿ, ಉದಾ. ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಎಂದು ರಚಿಸಿ.',
      listNoItems: 'ಶ್ಲೋಕಗಳಿಲ್ಲ. “ಶ್ಲೋಕಗಳನ್ನು ಸೇರಿಸಿ” ಒತ್ತಿ.',
      listRename: 'ಹೆಸರು ಬದಲಿಸಿ',
      listDelete: 'ಪಟ್ಟಿ ಅಳಿಸಿ',
      listDeleteAsk: 'ಈ ಪಟ್ಟಿಯನ್ನು ಅಳಿಸಬೇಕೇ?',
      listSearchPh: 'ಶ್ಲೋಕಗಳನ್ನು ಹುಡುಕಿ',
      listFromFavs: 'ಮೆಚ್ಚಿನವುಗಳಿಂದ',
      listLoading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
      listNoMatch: 'ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ',
      listClose: 'ಮುಚ್ಚಿ',
      listSave: 'ಉಳಿಸಿ',
      listCancel: 'ರದ್ದು',
      listUp: 'ಮೇಲಕ್ಕೆ',
      listDown: 'ಕೆಳಕ್ಕೆ',
      listRemove: 'ತೆಗೆದುಹಾಕಿ',
      listNameNeeded: 'ಹೆಸರು ನಮೂದಿಸಿ',
      tabGeneral: 'ಸಾಮಾನ್ಯ',
      listAddTo: 'ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ',
      openFull: 'ಪೂರ್ಣ ಸಂಗ್ರಹ ತೆರೆಯಿರಿ',
      vedaTitle: 'ವೇದಗಳು — ಸೂಕ್ತ ಸಂಗ್ರಹ',
      vedaSearch: 'ಸೂಕ್ತ ಹುಡುಕಿ...',
      vedaNone: 'ಹೊಂದುವ ಸೂಕ್ತಗಳಿಲ್ಲ',
      unit: 'ಸೂಕ್ತಗಳು',
      all: 'ಎಲ್ಲಾ',
      original: 'ಮೂಲ',
      showOriginal: 'ಮೂಲ ಲಿಪಿಯಲ್ಲಿ ತೋರಿಸು',
      lossyNote: 'ಇದು ಲಿಪ್ಯಂತರ. ಮೂಲದಲ್ಲಿರುವ ಕೆಲವು ಧ್ವನಿ ಭೇದಗಳು ಇಲ್ಲಿ ಕಾಣುವುದಿಲ್ಲ.',
      lossySvara: 'ಇದು ಲಿಪ್ಯಂತರ. ಕೆಲವು ಸ್ವರ ಚಿಹ್ನೆಗಳು ಇಲ್ಲಿ ಕಾಣುವುದಿಲ್ಲ — ಮೂಲ ನೋಡಿ.',
      romanNote: 'ಈ ಪುಟ ಆಂಗ್ಲ ಲಿಪಿಯಲ್ಲಿ ಮಾತ್ರ ಇದೆ.'
    }
  };

  /* ---------------------------------------------------------
     Character ranges
     --------------------------------------------------------- */
  function isTa(c) { var u = c.charCodeAt(0); return u >= 0x0B80 && u <= 0x0BFF; }
  function isDev(c) {
    var u = c.charCodeAt(0);
    return (u >= 0x0900 && u <= 0x097F) || (u >= 0x1CD0 && u <= 0x1CFF) ||
           (u >= 0xA8E0 && u <= 0xA8FF);
  }
  function isLatin(c) { return /[A-Za-z]/.test(c); }

  function detectScript(text) {
    var ta = 0, dev = 0, la = 0, i, c;
    for (i = 0; i < text.length; i++) {
      c = text.charAt(i);
      if (isTa(c)) ta++; else if (isDev(c)) dev++; else if (isLatin(c)) la++;
    }
    if (dev > ta && dev > la) return 'dev';
    if (ta > la) return 'ta';
    if (la > 0) return 'en';
    return null;
  }

  /* =========================================================
     TAMIL
     ========================================================= */
  var TA_VOWEL = {
    'அ': 'a', 'ஆ': 'aa', 'இ': 'i', 'ஈ': 'ii', 'உ': 'u', 'ஊ': 'uu',
    'எ': 'e', 'ஏ': 'ee', 'ஐ': 'ai', 'ஒ': 'o', 'ஓ': 'oo', 'ஔ': 'au'
  };
  var TA_SIGN = {
    'ா': 'aa', 'ி': 'i', 'ீ': 'ii', 'ு': 'u', 'ூ': 'uu',
    'ெ': 'e', 'ே': 'ee', 'ை': 'ai', 'ொ': 'o', 'ோ': 'oo', 'ௌ': 'au'
  };
  var TA_PULLI = '்';

  // Tamil vowels -> Devanagari (independent, sign)
  var TA2DEV_VOWEL = {
    'அ': ['अ', ''], 'ஆ': ['आ', 'ा'], 'இ': ['इ', 'ि'], 'ஈ': ['ई', 'ी'],
    'உ': ['उ', 'ु'], 'ஊ': ['ऊ', 'ू'], 'எ': ['ऎ', 'ॆ'], 'ஏ': ['ए', 'े'],
    'ஐ': ['ऐ', 'ै'], 'ஒ': ['ऒ', 'ॊ'], 'ஓ': ['ओ', 'ो'], 'ஔ': ['औ', 'ौ']
  };
  var TA_SIGN2VOWEL = {
    'ா': 'ஆ', 'ி': 'இ', 'ீ': 'ஈ', 'ு': 'உ', 'ூ': 'ஊ',
    'ெ': 'எ', 'ே': 'ஏ', 'ை': 'ஐ', 'ொ': 'ஒ', 'ோ': 'ஓ', 'ௌ': 'ஔ'
  };
  var TA2DEV_CONS = {
    'க': 'क', 'ங': 'ङ', 'ச': 'च', 'ஞ': 'ञ', 'ட': 'ट', 'ண': 'ण',
    'த': 'त', 'ந': 'न', 'ப': 'प', 'ம': 'म', 'ய': 'य', 'ர': 'र',
    'ல': 'ल', 'வ': 'व', 'ழ': 'ऴ', 'ள': 'ळ', 'ற': 'ऱ', 'ன': 'ऩ',
    'ஜ': 'ज', 'ஷ': 'ष', 'ஸ': 'स', 'ஹ': 'ह', 'ஶ': 'श'
  };

  /* ---------------------------------------------------------
     Reading Tamil in other letters
     ---------------------------------------------------------
     Tamil writes one letter for sounds that change with position:
     க is "k" at the start of a word (கந்தன் kandhan) but "g" between
     vowels (முருகன் murugan).  To be read aloud correctly, the English
     and Devanagari forms follow the sound, not the letter.

     Positions:  i = word-initial / after a different mute consonant
                 g = doubled (க்க)
                 n = right after its own nasal (ங்க, ந்த, ம்ப)
                 v = between vowels                                    */
  var TA_POS = {
    //        English                                      Devanagari
    'க': { en: { i: 'k',  g: 'kk',  n: 'g',  v: 'g'  }, dev: { i: 'क', g: 'क्क', n: 'ग', v: 'ग' } },
    'ங': { en: { i: 'ng', g: 'ng',  n: 'ng', v: 'ng' }, dev: { i: 'ङ', g: 'ङ्ङ', n: 'ङ', v: 'ङ' } },
    'ச': { en: { i: 's',  g: 'chch', n: 'j', v: 's'  }, dev: { i: 'स', g: 'च्च', n: 'ज', v: 'स' } },
    'ஞ': { en: { i: 'gn', g: 'nny', n: 'ny', v: 'ny' }, dev: { i: 'ज्ञ', g: 'ञ्ञ', n: 'ञ', v: 'ञ' } },
    'ட': { en: { i: 't',  g: 'tt',  n: 'd',  v: 'd'  }, dev: { i: 'ट', g: 'ट्ट', n: 'ड', v: 'ड' } },
    'ண': { en: { i: 'n',  g: 'nn',  n: 'n',  v: 'n'  }, dev: { i: 'ण', g: 'ण्ण', n: 'ण', v: 'ण' } },
    'த': { en: { i: 'th', g: 'thth', n: 'dh', v: 'th' }, dev: { i: 'त', g: 'त्त', n: 'द', v: 'त' } },
    'ந': { en: { i: 'n',  g: 'nn',  n: 'n',  v: 'n'  }, dev: { i: 'न', g: 'न्न', n: 'न', v: 'न' } },
    'ன': { en: { i: 'n',  g: 'nn',  n: 'n',  v: 'n'  }, dev: { i: 'न', g: 'न्न', n: 'न', v: 'न' } },
    'ப': { en: { i: 'p',  g: 'pp',  n: 'b',  v: 'p'  }, dev: { i: 'प', g: 'प्प', n: 'ब', v: 'प' } },
    'ம': { en: { i: 'm',  g: 'mm',  n: 'm',  v: 'm'  }, dev: { i: 'म', g: 'म्म', n: 'म', v: 'म' } },
    'ய': { en: { i: 'y',  g: 'yy',  n: 'y',  v: 'y'  }, dev: { i: 'य', g: 'य्य', n: 'य', v: 'य' } },
    'ர': { en: { i: 'r',  g: 'rr',  n: 'r',  v: 'r'  }, dev: { i: 'र', g: 'र्र', n: 'र', v: 'र' } },
    'ற': { en: { i: 'r',  g: 'tr',  n: 'dr', v: 'r'  }, dev: { i: 'र', g: 'ट्र', n: 'ड्र', v: 'र' } },
    'ல': { en: { i: 'l',  g: 'll',  n: 'l',  v: 'l'  }, dev: { i: 'ल', g: 'ल्ल', n: 'ल', v: 'ल' } },
    'ள': { en: { i: 'l',  g: 'll',  n: 'l',  v: 'l'  }, dev: { i: 'ळ', g: 'ळ्ळ', n: 'ळ', v: 'ळ' } },
    'ழ': { en: { i: 'zh', g: 'zh',  n: 'zh', v: 'zh' }, dev: { i: 'ऴ', g: 'ऴ्ऴ', n: 'ऴ', v: 'ऴ' } },
    'வ': { en: { i: 'v',  g: 'vv',  n: 'v',  v: 'v'  }, dev: { i: 'व', g: 'व्व', n: 'व', v: 'व' } },
    'ஜ': { en: { i: 'j',  g: 'jj',  n: 'j',  v: 'j'  }, dev: { i: 'ज', g: 'ज्ज', n: 'ज', v: 'ज' } },
    'ஷ': { en: { i: 'sh', g: 'shsh', n: 'sh', v: 'sh' }, dev: { i: 'ष', g: 'ष्ष', n: 'ष', v: 'ष' } },
    'ஸ': { en: { i: 's',  g: 'ss',  n: 's',  v: 's'  }, dev: { i: 'स', g: 'स्स', n: 'स', v: 'स' } },
    'ஹ': { en: { i: 'h',  g: 'hh',  n: 'h',  v: 'h'  }, dev: { i: 'ह', g: 'ह्ह', n: 'ह', v: 'ह' } },
    'ஶ': { en: { i: 'sh', g: 'shsh', n: 'sh', v: 'sh' }, dev: { i: 'श', g: 'श्श', n: 'श', v: 'श' } }
  };
  // In words borrowed from Sanskrit, ச is "ch" (சக்ஷு chakshu), not "s".
  var TA_SANSKRIT_CA = { en: 'ch', dev: 'च' };

  /* Sanskrit written in Tamil letters marks the sounds Tamil has no letter
     for with a small number after the syllable: க² kha, க³ ga, க⁴ gha. */
  var TA_SUP = {
    'க': { '²': ['kh', 'ख'], '³': ['g', 'ग'], '⁴': ['gh', 'घ'] },
    'ச': { '²': ['chh', 'छ'], '³': ['j', 'ज'], '⁴': ['jh', 'झ'] },
    'ட': { '²': ['th', 'ठ'], '³': ['d', 'ड'], '⁴': ['dh', 'ढ'] },
    'த': { '²': ['th', 'थ'], '³': ['d', 'द'], '⁴': ['dh', 'ध'] },
    'ப': { '²': ['ph', 'फ'], '³': ['b', 'ब'], '⁴': ['bh', 'भ'] }
  };
  var TA_SUP_CHARS = '²³⁴';
  // Vedic accent marks that Sanskrit pages carry inside Tamil words
  var VEDIC_MARK = /[॒॑॓॔᳐-᳿꣠-꣱]/;

  // Vowels as they are read: long e/o are just "e"/"o" in English,
  // long i/u are "ee"/"oo" (நீ nee, பூ poo).
  var TA_VOWEL_EN = {
    'அ': 'a', 'ஆ': 'aa', 'இ': 'i', 'ஈ': 'ee', 'உ': 'u', 'ஊ': 'oo',
    'எ': 'e', 'ஏ': 'e', 'ஐ': 'ai', 'ஒ': 'o', 'ஓ': 'o', 'ஔ': 'au'
  };
  // Devanagari readers know only one e and one o
  var TA_VOWEL_DEV = {
    'அ': ['अ', ''], 'ஆ': ['आ', 'ा'], 'இ': ['इ', 'ि'], 'ஈ': ['ई', 'ी'],
    'உ': ['उ', 'ु'], 'ஊ': ['ऊ', 'ू'], 'எ': ['ए', 'े'], 'ஏ': ['ए', 'े'],
    'ஐ': ['ऐ', 'ै'], 'ஒ': ['ओ', 'ो'], 'ஓ': ['ओ', 'ो'], 'ஔ': ['औ', 'ौ']
  };

  // homorganic nasal for each plosive
  var TA_NASAL_OF = { 'க': 'ங', 'ச': 'ஞ', 'ட': 'ண', 'த': 'ந', 'ப': 'ம', 'ற': 'ன' };

  /* Split Tamil text into units:
     {k:'c', c:<consonant>, v:<vowel sign|''>, mute:<bool>, sup:<²³⁴|''>, acc:<accents>}
     {k:'v', c:<independent vowel>, acc}
     {k:'x', c:<anything else>}                                   passthrough      */
  function taUnits(text) {
    text = String(text).replace(/[​-‍﻿]/g, '');
    var out = [], i = 0, n = text.length, ch, nx, u;
    while (i < n) {
      ch = text.charAt(i);
      u = null;
      if (TA2DEV_CONS[ch]) {
        nx = i + 1 < n ? text.charAt(i + 1) : '';
        if (nx === TA_PULLI) { u = { k: 'c', c: ch, v: null, mute: true }; i += 2; }
        else if (TA_SIGN[nx]) { u = { k: 'c', c: ch, v: nx, mute: false }; i += 2; }
        else { u = { k: 'c', c: ch, v: '', mute: false }; i += 1; }
      } else if (TA_VOWEL[ch]) {
        u = { k: 'v', c: ch }; i += 1;
      } else if (TA_SIGN[ch]) {
        // a vowel sign with no consonant in front of it (stray, but it happens
        // in the source texts) is read as the plain vowel
        u = { k: 'v', c: TA_SIGN2VOWEL[ch] }; i += 1;
      } else if (ch === TA_PULLI) {
        i += 1; continue;                              // stray pulli
      } else {
        out.push({ k: 'x', c: ch }); i += 1; continue;
      }
      u.sup = ''; u.acc = '';
      // superscript number and Vedic accents belong to the syllable before them
      while (i < n) {
        nx = text.charAt(i);
        if (TA_SUP_CHARS.indexOf(nx) !== -1) { u.sup = nx; i++; }
        else if (VEDIC_MARK.test(nx)) { u.acc += nx; i++; }
        else if (nx === TA_PULLI && u.k === 'c' && !u.mute && !u.v) { u.mute = true; u.v = null; i++; }
        else break;
      }
      out.push(u);
    }
    return out;
  }

  // Tamil signs that are not letters
  var TA_MISC = {
    'ௐ': { dev: 'ॐ', en: 'om' }, 'ஃ': { dev: 'ः', en: 'h' }, '꞉': { dev: 'ः', en: 'h' },
    '௦': { dev: '0', en: '0' }, '௧': { dev: '1', en: '1' }, '௨': { dev: '2', en: '2' },
    '௩': { dev: '3', en: '3' }, '௪': { dev: '4', en: '4' }, '௫': { dev: '5', en: '5' },
    '௬': { dev: '6', en: '6' }, '௭': { dev: '7', en: '7' }, '௮': { dev: '8', en: '8' },
    '௯': { dev: '9', en: '9' }, '௰': { dev: '१०', en: '10' }, '௱': { dev: '१००', en: '100' },
    '௲': { dev: '१०००', en: '1000' }
  };

  // The Grantha letters only appear in words borrowed from Sanskrit.  In those,
  // க and ட keep their voiceless sound between vowels (ஸ்லோகம் is "slokam",
  // not "slogam"), so their presence switches the voicing rule off for the word.
  var GRANTHA = /[ஜஷஸஹஶ²³⁴]/;

  /* One Tamil word -> English ('en') or Devanagari ('dev') */
  function taWord(text, target) {
    var u = taUnits(text), out = '', j, p, prev, next, pos, form, sup;
    var sanskrit = GRANTHA.test(text);
    // 'devx' is Devanagari on its way to Telugu/Kannada: those scripts have
    // a short and a long e and o, so Tamil's எ/ஏ and ஒ/ஓ are kept apart.
    var vtab = target === 'devx' ? TA2DEV_VOWEL : TA_VOWEL_DEV;
    if (target === 'devx') target = 'dev';
    var isDev = target === 'dev';
    for (j = 0; j < u.length; j++) {
      p = u[j];
      prev = j > 0 ? u[j - 1] : null;
      next = j + 1 < u.length ? u[j + 1] : null;

      if (p.k === 'v') {
        out += isDev ? vtab[p.c][0] + p.acc : TA_VOWEL_EN[p.c];
        continue;
      }
      if (p.k === 'x') {
        out += TA_MISC[p.c] ? TA_MISC[p.c][target] : p.c;
        continue;
      }

      // geminate: this muted consonant is followed by the same consonant
      if (p.mute && !p.sup && next && next.k === 'c' && next.c === p.c && !next.sup) {
        form = TA_POS[p.c][target].g;
        if (p.c === 'ச' && sanskrit) form = isDev ? 'च्च' : 'chch';
        out += form;
        j++;                                        // consume the pair
        p = u[j];
        out += vowelAfter(p, isDev, vtab);
        continue;
      }

      // A mute nasal right before its own plosive (ங்க, ஞ்ச, ண்ட, ந்த, ம்ப)
      if (p.mute && next && next.k === 'c' && TA_NASAL_OF[next.c] === p.c) {
        out += isDev ? TA_POS[p.c].dev.v + '्' : (p.c === 'ம' ? 'm' : 'n');
        continue;
      }

      if (p.mute) pos = 'i';                            // a coda stays voiceless
      else if (!prev || prev.k === 'x') pos = 'i';
      else if (prev.k === 'c' && prev.mute && prev.c === TA_NASAL_OF[p.c]) pos = 'n';
      else if (prev.k === 'c' && prev.mute) pos = 'i';   // after another mute consonant
      else pos = sanskrit ? 'i' : 'v';

      // Sanskrit jña (ஜ்ஞ) is one sound
      if (p.mute && p.c === 'ஜ' && next && next.k === 'c' && next.c === 'ஞ') {
        out += isDev ? 'ज्ञ' : 'gn';
        j++;
        out += vowelAfter(u[j], isDev, vtab);
        continue;
      }

      sup = p.sup && TA_SUP[p.c] && TA_SUP[p.c][p.sup];
      if (sup) form = sup[isDev ? 1 : 0];
      else if (p.c === 'ஞ') form = (!p.mute && (!prev || prev.k === 'x')) ? TA_POS['ஞ'][target].i
                                                                          : TA_POS['ஞ'][target].v;
      else if (p.c === 'ச' && sanskrit && pos !== 'n') form = TA_SANSKRIT_CA[target];
      // a ச் closing a word joins the next word's ச, read "ch" (முகனைச் செருவில்)
      else if (p.c === 'ச' && p.mute && !next) form = TA_SANSKRIT_CA[target];
      else form = TA_POS[p.c][target][pos];
      out += form;
      out += vowelAfter(p, isDev, vtab);
    }
    return out;
  }

  function vowelAfter(p, isDev, vtab) {
    if (isDev) {
      if (p.mute) return '्' + p.acc;
      return (p.v ? (vtab || TA_VOWEL_DEV)[TA_SIGN2VOWEL[p.v]][1] : '') + p.acc;
    }
    if (p.mute) return '';
    return p.v ? TA_VOWEL_EN[TA_SIGN2VOWEL[p.v]] : 'a';
  }

  function taConvert(text, target) {
    if (INDIC[target]) return dev2indic(taConvert(text, 'devx'), target);
    var key = target === 'devx' ? 'dev' : target;
    // word by word, so the Sanskrit-loanword rule is decided per word
    return String(text).replace(/[஀-௿²³⁴॒॑॓॔᳐-᳿꣠-꣱]+/g, function (w) {
      var bare = w.replace(/[²³⁴॒॑॓॔᳐-᳿꣠-꣱]/g, '');
      if (bare === 'ஸ்ரீ' || bare === 'ஶ்ரீ') return key === 'dev' ? 'श्री' : 'sri';
      return taWord(w, target);
    }).replace(/꞉/g, key === 'dev' ? 'ः' : 'h');
  }
  function ta2dev(text) { return taConvert(text, 'dev'); }
  function ta2en(text) { return taConvert(text, 'en'); }

  /* =========================================================
     DEVANAGARI
     ========================================================= */
  var DEV_VIRAMA = '्';
  var DEV_ACCENTS = /[॒॑॓॔᳐-᳿꣠-꣱ꣳ]/g;

  // English column is spelled to be read as it sounds (no diacritics):
  // श/ष "sh", आ "aa", ई "ee", ऊ "oo".
  var DEV_CONS = {
    'क': { en: 'k',  ta: 'க' }, 'ख': { en: 'kh', ta: 'க' },
    'ग': { en: 'g',  ta: 'க' }, 'घ': { en: 'gh', ta: 'க' },
    'ङ': { en: 'n',  ta: 'ங' },
    'च': { en: 'ch', ta: 'ச' }, 'छ': { en: 'chh', ta: 'ச' },
    'ज': { en: 'j',  ta: 'ஜ' }, 'झ': { en: 'jh', ta: 'ஜ' },
    'ञ': { en: 'n',  ta: 'ஞ' },
    'ट': { en: 't',  ta: 'ட' }, 'ठ': { en: 'th', ta: 'ட' },
    'ड': { en: 'd',  ta: 'ட' }, 'ढ': { en: 'dh', ta: 'ட' },
    'ण': { en: 'n',  ta: 'ண' },
    'त': { en: 't',  ta: 'த' }, 'थ': { en: 'th', ta: 'த' },
    'द': { en: 'd',  ta: 'த' }, 'ध': { en: 'dh', ta: 'த' },
    'न': { en: 'n',  ta: 'ந' }, 'ऩ': { en: 'n',  ta: 'ன' },
    'प': { en: 'p',  ta: 'ப' }, 'फ': { en: 'ph', ta: 'ப' },
    'ब': { en: 'b',  ta: 'ப' }, 'भ': { en: 'bh', ta: 'ப' },
    'म': { en: 'm',  ta: 'ம' },
    'य': { en: 'y',  ta: 'ய' }, 'र': { en: 'r',  ta: 'ர' },
    'ऱ': { en: 'r',  ta: 'ற' },
    'ल': { en: 'l',  ta: 'ல' }, 'ळ': { en: 'l',  ta: 'ள' },
    'ऴ': { en: 'zh', ta: 'ழ' },
    'व': { en: 'v',  ta: 'வ' },
    'श': { en: 'sh', ta: 'ஶ' }, 'ष': { en: 'sh', ta: 'ஷ' },
    'स': { en: 's',  ta: 'ஸ' }, 'ह': { en: 'h',  ta: 'ஹ' }
  };
  var DEV_VOWEL = {
    'अ': { en: 'a',  ta: 'அ' }, 'आ': { en: 'aa', ta: 'ஆ' },
    'इ': { en: 'i',  ta: 'இ' }, 'ई': { en: 'ee', ta: 'ஈ' },
    'उ': { en: 'u',  ta: 'உ' }, 'ऊ': { en: 'oo', ta: 'ஊ' },
    'ऋ': { en: 'ri', ta: 'ரி' }, 'ॠ': { en: 'ree', ta: 'ரீ' },
    'ऌ': { en: 'lri', ta: 'லி' }, 'ॡ': { en: 'lree', ta: 'லீ' },
    'ऎ': { en: 'e',  ta: 'எ' }, 'ए': { en: 'e',  ta: 'ஏ' },
    'ऐ': { en: 'ai', ta: 'ஐ' },
    'ऒ': { en: 'o',  ta: 'ஒ' }, 'ओ': { en: 'o',  ta: 'ஓ' },
    'औ': { en: 'au', ta: 'ஔ' }
  };
  // vowel sign -> independent vowel
  var DEV_SIGN = {
    'ा': 'आ', 'ि': 'इ', 'ी': 'ई', 'ु': 'उ', 'ू': 'ऊ',
    'ृ': 'ऋ', 'ॄ': 'ॠ', 'ॢ': 'ऌ', 'ॣ': 'ॡ',
    'ॆ': 'ऎ', 'े': 'ए', 'ै': 'ऐ', 'ॊ': 'ऒ', 'ो': 'ओ', 'ौ': 'औ'
  };
  // In Tamil letters, the Sanskrit sounds Tamil has no letter for are marked
  // with a small number after the syllable: ख க², ग க³, घ க⁴.
  var DEV_TA_SUP = {
    'ख': '²', 'ग': '³', 'घ': '⁴', 'छ': '²', 'झ': '⁴',
    'ठ': '²', 'ड': '³', 'ढ': '⁴', 'थ': '²', 'द': '³', 'ध': '⁴',
    'फ': '²', 'ब': '³', 'भ': '⁴'
  };
  // anusvara is read as the nasal of the consonant after it
  var DEV_LABIAL = /[पफबभम]/;
  var DEV_STOP = /[कखगघङचछजझञटठडढणतथदधन]/;
  // Tamil vowel signs, keyed by the Tamil independent vowel
  var TA_VOWEL2SIGN = {
    'அ': '', 'ஆ': 'ா', 'இ': 'ி', 'ஈ': 'ீ', 'உ': 'ு', 'ஊ': 'ூ',
    'எ': 'ெ', 'ஏ': 'ே', 'ஐ': 'ை', 'ஒ': 'ொ', 'ஓ': 'ோ', 'ஔ': 'ௌ'
  };

  function devConvert(text, target) {
    var i = 0, n, out = '', ch, info, vsign, vow, k;
    // drop svara marks and other Vedic accents first
    text = text.replace(DEV_ACCENTS, function (m) {
      return m === 'ꣳ' ? (target === 'ta' ? 'ம்' : 'm') : '';
    });
    // zero-width joiners sit between a consonant and its vowel sign in some
    // sources (श‍ृ); they would hide the sign from the lookahead below.
    text = text.replace(/[​-‍﻿]/g, '');
    n = text.length;
    while (i < n) {
      ch = text.charAt(i);
      info = DEV_CONS[ch];
      // ज्ञ is read "gn" (ज्ञान gnaana)
      if (target === 'en' && ch === 'ज' && text.charAt(i + 1) === DEV_VIRAMA &&
          text.charAt(i + 2) === 'ञ') {
        out += 'g';
        i += 2; continue;                        // ञ follows and gives the "n"
      }
      if (info) {
        // gather the vowel that follows
        vsign = null; k = i + 1;
        if (k < n && text.charAt(k) === DEV_VIRAMA) {
          out += (target === 'ta' ? info.ta + '்' + (DEV_TA_SUP[ch] || '') : info.en);
          i = k + 1; continue;
        }
        if (k < n && DEV_SIGN[text.charAt(k)]) { vsign = text.charAt(k); k++; }
        vow = vsign ? DEV_SIGN[vsign] : 'अ';
        if (target === 'ta') {
          var taVow = DEV_VOWEL[vow].ta;              // e.g. 'ஆ', or 'ரி' for ऋ
          if (TA_VOWEL2SIGN[taVow] !== undefined) {
            out += info.ta + TA_VOWEL2SIGN[taVow] + (DEV_TA_SUP[ch] || '');   // normal vowel sign
          } else {
            // ऋ ॠ ऌ ॡ have no Tamil sign — write the consonant muted, then spell it
            out += info.ta + '்' + (DEV_TA_SUP[ch] || '') + taVow;
          }
        } else {
          out += info.en + DEV_VOWEL[vow].en;
        }
        i = k; continue;
      }
      if (DEV_VOWEL[ch]) {
        out += (target === 'ta' ? DEV_VOWEL[ch].ta : DEV_VOWEL[ch].en);
        i++; continue;
      }
      if (ch === 'ं') {
        if (target === 'ta') out += 'ம்';
        else {
          var nxc = text.charAt(i + 1);
          out += (DEV_STOP.test(nxc) && !DEV_LABIAL.test(nxc)) ? 'n' : 'm';
        }
        i++; continue;
      }
      if (ch === 'ँ') { out += (target === 'ta' ? 'ம்' : 'n'); i++; continue; }
      if (ch === 'ः' || ch === '꞉') { out += (target === 'ta' ? 'ஃ' : 'h'); i++; continue; }
      if (ch === 'ऽ') { i++; continue; }
      if (ch === 'ॐ') { out += (target === 'ta' ? 'ஓம்' : 'om'); i++; continue; }
      if (ch === '।') { out += '|'; i++; continue; }
      if (ch === '॥') { out += '||'; i++; continue; }
      if (ch >= '०' && ch <= '९') {
        out += String.fromCharCode(48 + (ch.charCodeAt(0) - 0x0966)); i++; continue;
      }
      out += ch; i++;
    }
    return out;
  }

  function dev2ta(t) { return devConvert(t, 'ta'); }

  /* ---------------------------------------------------------
     Devanagari -> Telugu / Kannada
     The blocks line up letter for letter (क U+0915, క U+0C15,
     ಕ U+0C95), so most letters move by a fixed offset.  The few
     that have no twin are listed here.
     --------------------------------------------------------- */
  var INDIC_FIX = {
    te: { 'ऩ': 'న', '़': '', 'ॐ': 'ఓం', 'ꣳ': 'ం', 'ॅ': 'ె', 'ऄ': 'అ' },
    kn: { 'ऩ': 'ನ', 'ऴ': 'ೞ', 'ॐ': 'ಓಂ', 'ꣳ': 'ಂ', 'ॅ': 'ೆ', 'ऄ': 'ಅ' }
  };
  // Devanagari code points (as offsets in the block) that have a twin
  var INDIC_OK = {
    te: /[\u0C01-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C60-\u0C63\u0C66-\u0C6F]/,
    kn: /[\u0C81-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CE0-\u0CE3\u0CE6-\u0CEF]/
  };
  // Vedic accents Telugu and Kannada fonts carry: anudatta, udatta, double svarita
  var INDIC_KEEP_ACC = /[॒॑᳚]/;
  var INDIC_DROP_ACC = /[॓॔᳐-᳙᳛-᳿꣠-꣱ꣴ-꣹]/;

  var HOMORGANIC = { 'ङ': 'कखगघ', 'ञ': 'चछजझ', 'ण': 'टठडढ', 'न': 'तथदध', 'म': 'पफबभ' };

  function dev2indic(text, target) {
    var base = INDIC[target], fix = INDIC_FIX[target], ok = INDIC_OK[target];
    var out = '', i, ch, u, m;
    text = String(text).replace(/[​-‍﻿]/g, function (z) {
      return (z === '\u200C' || z === '\u200D') ? z : '';
    });
    // a nasal before its own stop is written as sunna: గంగ, ಶಂಕರ
    // (an accent on the syllable before stays after the sunna: चं॒द्रां)
    text = text.replace(/([\u0951\u0952\u1CDA]*)([ङञणनम])्(?=[\u0951\u0952\u1CDA]*[क-ह])/g,
      function (m, acc, nas, off, str) {
        var nx = str.slice(off + m.length).replace(/^[\u0951\u0952\u1CDA]+/, '').charAt(0);
        return (HOMORGANIC[nas] || '').indexOf(nx) !== -1 ? 'ं' + acc : m;
      });
    for (i = 0; i < text.length; i++) {
      ch = text.charAt(i);
      if (fix[ch] !== undefined) { out += fix[ch]; continue; }
      if (ch >= '०' && ch <= '९') { out += String.fromCharCode(48 + (ch.charCodeAt(0) - 0x0966)); continue; }
      u = ch.charCodeAt(0);
      if (u >= 0x0900 && u <= 0x097F) {
        if (ch === '।' || ch === '॥' || INDIC_KEEP_ACC.test(ch)) { out += ch; continue; }
        m = String.fromCharCode(base + (u - 0x0900));
        if (ok.test(m)) { out += m; continue; }
        // no twin: a dropped accent, or a rare letter kept in Devanagari
        if (/[॒-॔]/.test(ch)) continue;
        out += ch; continue;
      }
      if (INDIC_DROP_ACC.test(ch)) continue;
      out += ch;
    }
    return out;
  }
  function dev2te(t) { return dev2indic(t, 'te'); }
  function dev2kn(t) { return dev2indic(t, 'kn'); }
  function dev2en(t) { return devConvert(t, 'en'); }

  /* =========================================================
     Public conversion
     ========================================================= */
  function runScriptOf(c) {
    if (isTa(c)) return 'ta';
    if (isDev(c)) return 'dev';
    return null;
  }

  function convertRun(buf, src, target) {
    if (!buf || src === null || src === target) return buf;
    if (INDIC[target]) return src === 'ta' ? taConvert(buf, target) : dev2indic(buf, target);
    if (src === 'ta') return target === 'dev' ? ta2dev(buf) : ta2en(buf);
    return target === 'ta' ? dev2ta(buf) : dev2en(buf);
  }

  /* Some pages mix scripts — Tamil headings over Devanagari verses, and the
     other way round.  So convert run by run rather than guessing one script
     for the whole page.  Latin runs are always left alone. */
  function convert(text, target) {
    if (!text) return text;
    text = String(text);
    var out = '', buf = '', cur = null, i, c, s;
    for (i = 0; i < text.length; i++) {
      c = text.charAt(i);
      s = runScriptOf(c);
      if (s === null && (c === '\u200C' || c === '\u200D')) s = cur;
      // superscript numbers, Vedic accents and the colon-visarga stay with
      // the Tamil word they are written in
      if (cur === 'ta' && (TA_SUP_CHARS.indexOf(c) !== -1 || VEDIC_MARK.test(c) || c === '꞉')) s = 'ta';
      else if (c === '꞉' && cur) s = cur;
      if (s !== cur) { out += convertRun(buf, cur, target); buf = ''; cur = s; }
      buf += c;
    }
    return out + convertRun(buf, cur, target);
  }

  /* =========================================================
     Named things — headings, categories, titles of known works.
     A name is looked up, never spelled out letter by letter, so
     ஷீரடி சாய் shows as "Shirdi Sai" and பொதுவான ஸ்லோகங்கள்
     as "Common Slokas".  names.js supplies the table.
     ========================================================= */
  var nameIndex = null;

  function buildNameIndex() {
    nameIndex = {};
    var src = global.RS_NAMES || {};
    for (var k in src) {
      var e = src[k];
      nameIndex[k.trim()] = { ta: k.trim(), en: e.en, dev: e.dev, te: e.te, kn: e.kn };
      // so a title already written in English or Devanagari resolves too
      if (e.en) nameIndex[e.en.trim()] = nameIndex[k.trim()];
      if (e.dev) nameIndex[e.dev.trim()] = nameIndex[k.trim()];
      (e.alt || []).forEach(function (a) { nameIndex[a.trim()] = nameIndex[k.trim()]; });
    }
    return nameIndex;
  }

  function lookupName(s, target) {
    if (!nameIndex) buildNameIndex();
    var e = nameIndex[String(s).trim()];
    if (!e) return null;
    if (e[target]) return e[target];
    // Telugu and Kannada names come from the Devanagari spelling
    if (INDIC[target] && e.dev) return dev2indic(e.dev, target);
    return null;
  }

  function titleCase(s) {
    return s.replace(/(^|[\s(\[/–—-])([a-z])/g, function (m, pre, c) {
      return pre + c.toUpperCase();
    });
  }

  /* Convert a heading or title.  Falls back to transliteration, with
     initial capitals, for the verse first lines that have no name. */
  function convertName(text, target) {
    if (!text) return text;
    var t = String(text);
    // arrows and similar marks around a label are decoration, not part of the name
    var lead = (t.match(/^[\s\u25B6-\u25BF\u2190-\u21FF\u00BB\u203A\u2022\u00B7]*/) || [''])[0];
    var tail = (t.match(/[\s\u25B6-\u25BF\u2190-\u21FF\u00BB\u203A\u2022\u00B7]*$/) || [''])[0];
    if (lead.length === t.length) return t;
    var core = t.slice(lead.length, t.length - tail.length);
    if (!core) return t;

    var hit = lookupName(core, target);
    if (hit) return lead + hit + tail;

    // "ऋग्वेदः · ரிக் வேதம்" names the same thing in two scripts; show it once.
    if (core.indexOf('·') !== -1) {
      var seenDot = {}, outDot = [];
      core.split('·').forEach(function (x) {
        x = x.trim();
        if (!x) return;
        var cv = convertName(x, target);
        if (!seenDot[cv]) { seenDot[cv] = 1; outDot.push(cv); }
      });
      return lead + outDot.join(' · ') + tail;
    }

    // "Tamil — Devanagari" pairs name the same work twice; show it once.
    // Match the longest run of dash-separated pieces that is itself a name,
    // so "Sri Rudram — Namakam" stays whole instead of splitting in two.
    if (core.indexOf('—') !== -1) {
      var parts = core.split('—').map(function (x) { return x.trim(); })
                      .filter(function (x) { return x; });
      var out = [], seen = {}, i = 0, j, cand, h, v;
      while (i < parts.length) {
        v = null;
        for (j = parts.length; j > i; j--) {
          cand = parts.slice(i, j).join(' — ');
          h = lookupName(cand, target);
          if (h) { v = h; i = j; break; }
        }
        if (v === null) { v = fallbackName(parts[i], target); i++; }
        if (!seen[v]) { seen[v] = 1; out.push(v); }
      }
      return lead + out.join(' — ') + tail;
    }
    // "12 ஆலயங்கள் / 244 திருப்புகழ்": look up the words between the numbers
    if (/[\d\/|]/.test(core)) {
      return lead + core.split(/(\s*[\d\/|]+\s*)/).map(function (seg) {
        if (!seg || /^[\s\d\/|]*$/.test(seg)) return seg;
        return convertName(seg, target);
      }).join('') + tail;
    }
    return lead + fallbackName(core, target) + tail;
  }

  function fallbackName(s, target) {
    var v = convert(s, target);
    if (target !== 'en') return v;
    return titleCase(v);
  }

  /* What is lost going from src to target?
     null | 'sounds' | 'svara' | 'roman'                         */
  function lossReason(text, target) {
    var src = detectScript(text);
    if (!src || src === target) return null;
    if (src === 'en') return 'roman';
    if (src === 'dev' && target === 'ta') {
      return /[॒॑᳚᳐-᳿]/.test(text) ? 'svara' : 'sounds';
    }
    if (src === 'dev' && INDIC[target]) {
      return INDIC_DROP_ACC.test(text) ? 'svara' : null;
    }
    if (src === 'dev' && target === 'en') {
      return /[॒॑᳚᳐-᳿]/.test(text) ? 'svara' : null;
    }
    return null;                       // Tamil is fully representable elsewhere
  }

  /* =========================================================
     Preference, stored per device
     ========================================================= */
  var KEY = 'rsLang';
  function getLang() {
    try {
      var v = null;
      try { if (window.RSNative) v = window.RSNative.get(KEY); } catch (e) {}
      if (!v) v = localStorage.getItem(KEY);
      if (v && LANGS.indexOf(v) !== -1) return v;
    } catch (e) {}
    return 'ta';
  }
  function setLang(v) {
    if (LANGS.indexOf(v) === -1) return;
    try { localStorage.setItem(KEY, v); } catch (e) {}
    try { if (window.RSNative) window.RSNative.set(KEY, v); } catch (e) {}
  }
  function t(key) { return (UI[getLang()] || UI.ta)[key]; }

  /* A <select> the pages can drop into their header. */
  function buildPicker(onChange) {
    var sel = document.createElement('select');
    sel.className = 'lang-picker';
    sel.setAttribute('aria-label', 'Script / எழுத்து / लिपि / లిపి / ಲಿಪಿ');
    LANGS.forEach(function (l) {
      var o = document.createElement('option');
      o.value = l; o.textContent = UI[l].name;
      if (l === getLang()) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      setLang(sel.value);
      if (onChange) onChange(sel.value);
    });
    return sel;
  }

  global.RS = {
    LANGS: LANGS, UI: UI, t: t,
    detectScript: detectScript,
    convert: convert, convertName: convertName, lossReason: lossReason,
    lookupName: lookupName, titleCase: titleCase,
    ta2dev: ta2dev, ta2en: ta2en, dev2ta: dev2ta, dev2en: dev2en,
    dev2te: dev2te, dev2kn: dev2kn,
    getLang: getLang, setLang: setLang, buildPicker: buildPicker
  };
})(typeof window !== 'undefined' ? window : globalThis);

if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.RS;
