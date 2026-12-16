// Hindi strings for home; English source: src/i18n/strings/en/home.ts.
import type { Translation } from "../../ui";

export default {
  hero: {
    logoAlt: "Editora लोगो",
    download: "डाउनलोड करें",
    free: 'macOS, Windows और Linux के लिए मुफ़्त और ओपन सोर्स। <a href="#download">अन्य प्लेटफ़ॉर्म और पैकेज</a>',
  },
  badges: {
    license: "MIT License",
    github: "GitHub पर ओपन सोर्स",
    ci: "बिल्ड",
    ciPassing: "बिल्ड सफल",
    ciFailure: "बिल्ड विफल",
    ciOther: "बिल्ड {status}",
  },
  seeIt: {
    lead: "असली एडिटर, कोई मॉकअप नहीं: कोड, प्रोजेक्ट मैप, Git, HTTP क्लाइंट और बहुत कुछ। पूरे आकार में देखने के लिए किसी तस्वीर पर क्लिक करें।",
  },
  why: {
    cta: {
      button: "Editora डाउनलोड करें",
      text: 'macOS, Windows और Linux के लिए मुफ़्त और ओपन सोर्स। <a href="/compare">देखें कि यह दूसरों से कैसे अलग है</a>।',
    },
    tools: {
      heading: "आपके पहले से मौजूद टूल इस्तेमाल करता है",
      lead: "Editora आपके टूलचेन की अपनी अलग कॉपी साथ नहीं लाता। यह आपकी मशीन पर पहले से मौजूद CLI को चलाता है, इसलिए आपको आपके ही वर्शन और आपका ही कॉन्फ़िगरेशन मिलता है। Git, Mermaid, आरेख टूल, Typst, लैंग्वेज सर्वर और डीबगर तब तक नज़र से दूर रहते हैं जब तक उनका टूल न मिल जाए।",
    },
  },
  latest: {
    heading: "ताज़ा समाचार",
    all: "सभी समाचार",
    beta: "Beta",
  },
  whatsNew: {
    heading: "नया क्या है",
    lead: 'हाल के कुछ बदलाव। <a href="/whats-new">अब तक जारी हुआ सब कुछ</a> देखें।',
    separator: ": ",
    more: "और दिखाएँ &rarr;",
    items: {
      agent: {
        title: "Editora एजेंट",
        detail: "एक बिल्ट-इन कोडिंग एजेंट: यह लैंग्वेज सर्वर के ज़रिए कोड पढ़ता है, टेस्ट चलाता और डीबग करता है, कुछ भी चलाने से पहले पूछता है, और आपके सीक्रेट कभी मॉडल को नहीं भेजता।",
      },
      "agent-panel": {
        title: "एक संपूर्ण AI एजेंट पैनल",
        detail: "चरण कार्ड के रूप में; गटर में एजेंट के बदलाव, रखें और पूर्ववत करें बटनों के साथ; अपने-अपने वर्कट्री में चैट; और एक एजेंट लेआउट जो पूरी विंडो चैट को दे देता है।",
      },
      "spring-boot": {
        title: "Spring Boot",
        detail: "Initializr से नए प्रोजेक्ट और स्टार्टर, रन और डीबग कॉन्फ़िगरेशन, Spring Boot टूल विंडो, कॉन्फ़िगरेशन फ़ाइलों में मदद, और प्रोजेक्ट मैप पर बीन।",
      },
      "live-collab": {
        title: "लाइव सहयोग (beta)",
        detail: "एक प्रोजेक्ट को साथ मिलकर संपादित करें, हर कोई अपने Editora में, और सबके लिए होस्ट का लैंग्वेज सर्वर। न कोई खाता, न हमारा कोई सर्वर।",
      },
      coverage: {
        title: "कोड कवरेज",
        detail: "आपके टूल की LCOV, Cobertura, JaCoCo या Go रिपोर्ट गटर, स्टेटस बार और प्रोजेक्ट मैप में, और कवरेज के साथ टेस्ट चलाएँ।",
      },
      "gitlab-rebase-plugins": {
        title: "GitLab, रीबेस और प्लगइन",
        detail: "glab के ज़रिए GitLab (alpha), इंटरैक्टिव रीबेस, GitHub सूचनाएँ, और प्लगइन (अब Beta) जो भाषाएँ जोड़ते हैं और फ़ाइलों को सजाते हैं।",
      },
    },
  },
  features: {
    heading: "सुविधाएँ",
    all: "सभी {count} सुविधाएँ &rarr;",
    lead: 'कुछ ख़ास बातें। <a href="/features">सुविधाओं के पेज</a> पर हर एक है, इस हिसाब से समूहित कि आप क्या कर रहे हैं।',
    areas: "सुविधा क्षेत्र",
  },
  languages: {
    heading: "आपके स्टैक के साथ काम करता है",
    lead: "दर्जनों भाषाओं के लिए सिंटैक्स हाइलाइटिंग, और {count} लैंग्वेज सर्वर से कम्प्लीशन, परिभाषा पर जाना और डायग्नॉस्टिक। लाइव पूर्वावलोकन उन फ़ॉर्मेट को कवर करते हैं जिन्हें आप सबसे ज़्यादा पढ़ते हैं।",
  },
  keymaps: {
    heading: "आपका कीमैप, आपकी कुंजियाँ",
    lead: "अपनी पहले से बनी मसल मेमोरी साथ लाएँ। एक कीमैप चुनें और हर शॉर्टकट उसी के हिसाब से चलेगा, या किसी भी कमांड को अपनी पसंद की कुंजी से दोबारा बाँधें।",
  },
  themes: {
    heading: "इसे अपना बनाएँ",
    lead: "25+ एडिटर थीम के साथ आता है (और आप अपनी थीम जोड़ सकते हैं)। यहाँ कुछ आज़माएँ और पूरी साइट उसी रंग में रंग जाएगी।",
  },
  performance: {
    heading: "रफ़्तार के लिए बना",
    lead: "Editora UI थ्रेड को खाली रखता है। काम धीरे-धीरे, UI थ्रेड से बाहर, और सिर्फ़ उसी पर होता है जो दिख रहा है।",
    stats: [
      {
        stat: "UI थ्रेड से बाहर",
        body: "टोकनाइज़िंग, पार्सिंग और खोज बैकग्राउंड में चलते हैं, इसलिए टाइप करते समय एडिटर कभी नहीं अटकता।",
      },
      {
        stat: "बड़ी फ़ाइलें भी सहज",
        body: "200,000 पंक्तियाँ या 16 MB+ होने पर हाइलाइटिंग और मिनीमैप बंद हो जाते हैं; 50 MB+ की फ़ाइल सीमित लोड के साथ केवल-पढ़ने के लिए खुलती है, ताकि कई GB का लॉग मेमोरी ख़त्म न कर सके।",
      },
      {
        stat: "सब कुछ क्रमिक",
        body: "संपादन के बाद सिर्फ़ बदली हुई पंक्ति से दोबारा टोकनाइज़ होता है; ओवरले और गटर सिर्फ़ दिखने वाली पंक्तियाँ फिर से बनाते हैं, हर फ़्रेम में एक बार।",
      },
      {
        stat: "सीमित मेमोरी",
        body: "सीमित पूर्ववत इतिहास और सीमित लोड मेमोरी को अनुमान के अनुसार रखते हैं, बहुत बड़ी फ़ाइलों पर भी।",
      },
    ],
  },
  download: {
    heading: "डाउनलोड",
    lead: "हर रिलीज़ के साथ macOS, Windows और Linux के नेटिव इंस्टॉलर जुड़े हैं, साथ ही Windows और Linux के लिए चलाने योग्य jar (इनके लिए JDK&nbsp;25 चाहिए)।",
    platforms: {
      macos: "DMG इंस्टॉलर (x64 / arm64), या Apple Silicon पर Homebrew",
      windows: "MSI इंस्टॉलर (x64)",
      linux: "DEB / RPM / AppImage / tar.gz (x64), tar.gz (arm64), या Debian और Ubuntu पर apt",
    },
    button: "डाउनलोड करें",
    buttonFor: "{os} के लिए डाउनलोड करें",
    buttonForVersion: "{os} के लिए डाउनलोड करें ({version})",
    toggle: "सभी प्लेटफ़ॉर्म के डाउनलोड दिखाएँ",
    assets: {
      macosArm: "macOS (Apple Silicon)",
      macosIntel: "macOS (Intel)",
      windowsArm: "Windows (ARM64)",
      windowsX64: "Windows (x64)",
      linuxArm: "Linux (ARM64)",
      linuxX64: "Linux (x64)",
    },
    allReleases: "सभी रिलीज़",
    sub: "नेटिव इंस्टॉलर (Java रनटाइम साथ में, और कुछ इंस्टॉल करने की ज़रूरत नहीं), या JDK&nbsp;25 पर <code>java -jar</code> के लिए चलाने योग्य jar।",
    packages:
      'Apple Silicon वाले Mac पर आप इसे Homebrew से भी इंस्टॉल कर सकते हैं: <code>brew install --cask adriandeleon/tap/editora</code>। Debian और Ubuntu पर <a href="https://vitrina-project.dev">Vitrina</a> apt रिपॉज़िटरी जोड़ें और <code>sudo apt install editora</code> चलाएँ; दोनों तरीक़े Editora को आपके लिए अप-टू-डेट रखते हैं।',
    installSteps:
      '<a href="{docs}">हर पैकेज के इंस्टॉल चरण</a>: कौन-सी फ़ाइल चुनें, tarball और AppImage, apt रिपॉज़िटरी जोड़ना, और जाँचना कि यह चलता है।',
    signing:
      'macOS ऐप Apple द्वारा साइन और नोटराइज़ किया गया है, और Linux पैकेज और jar (.deb, .rpm, AppImage, tar.gz, .jar) OpenPGP हस्ताक्षरों के साथ आते हैं। हर फ़ाइल <code>checksums_sha256.txt</code> में सूचीबद्ध है और उसका बिल्ड प्रोवेनेंस अटेस्टेशन है (<a href="{docs}">डाउनलोड की जाँच</a>)। Windows इंस्टॉलर साइन नहीं किया गया है: अगर SmartScreen दिखे, तो <em>More info → Run anyway</em> चुनें।',
  },
  quickstart: {
    heading: "सोर्स से बिल्ड करें और चलाएँ",
    lead: "JDK&nbsp;25+ चाहिए। Maven रैपर साथ में है, इसलिए लोकल Maven इंस्टॉल करने की ज़रूरत नहीं।",
    terminal: "टर्मिनल",
    builtNote:
      "AI कोडिंग टूल की मदद से खुले में बनाया गया। हर बदलाव GitHub पर रिव्यू किए गए, टेस्ट किए गए कमिट के रूप में आता है।",
  },
} satisfies Translation<"home">;
