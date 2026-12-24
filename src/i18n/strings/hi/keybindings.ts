// Hindi strings for keybindings; English source: src/i18n/strings/en/keybindings.ts.
import type { Translation } from "../../ui";

export default {
  title: "कीबाइंडिंग — Editora",
  description:
    "Editora के पाँच कीमैप (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA): Windows, Linux और macOS पर हर कमांड के डिफ़ॉल्ट कॉर्ड, क्षेत्र के अनुसार समूहित।",
  heading: "कीबाइंडिंग",
  lead: 'Editora पाँच कीमैप के साथ आता है; नीचे एक चुनें। <strong>Emacs</strong> डिफ़ॉल्ट है; आप <strong>सेटिंग्स → कीमैप</strong> में इनमें से किसी पर भी जा सकते हैं (या किसी भी कमांड को दोबारा बाँध सकते हैं)। हर बाइंडिंग एक <strong>कमांड</strong> से जुड़ी है, इसलिए वही कार्रवाइयाँ कमांड पैलेट से भी उपलब्ध हैं (पूरी <a href="/commands">कमांड सूची</a> देखें)।',
  legend: {
    emacs:
      "कॉर्ड वैसे ही लिखे गए हैं जैसे Editora उन्हें लिखता है। <strong>Emacs</strong> कीमैप हर प्लेटफ़ॉर्म पर Emacs संकेतन इस्तेमाल करता है: <kbd>C-</kbd> Control, <kbd>M-</kbd> Alt / Option (Meta), <kbd>S-</kbd> Shift, <kbd>Cmd-</kbd> Command; स्पेस से अलग कुंजियाँ एक क्रम हैं, जैसे <kbd>C-x</kbd> और फिर <kbd>C-s</kbd>।",
    others:
      "बाक़ी कीमैप प्लेटफ़ॉर्म का संकेतन इस्तेमाल करते हैं: Windows और Linux पर <kbd>Ctrl+Shift+P</kbd>, और macOS पर <kbd>⌃</kbd> Control, <kbd>⌥</kbd> Option, <kbd>⇧</kbd> Shift, <kbd>⌘</kbd> Command, जैसे <kbd>⇧⌘P</kbd>। जहाँ किसी कमांड के एक से ज़्यादा कॉर्ड हैं, वहाँ पहला वही है जो Editora अपने मेन्यू और पैलेट में दिखाता है।",
  },
  platform: "प्लेटफ़ॉर्म",
  pc: "Windows / Linux",
  mac: "macOS",
  pcCount: "Windows और Linux पर डिफ़ॉल्ट बाइंडिंग वाली {count} कमांड।",
  macCount: "macOS पर डिफ़ॉल्ट बाइंडिंग वाली {count} कमांड।",
  or: "या",
  note: "<strong>macOS:</strong> Editora, CUA, Sublime Text, VS Code और IntelliJ के लिए एक अलग macOS कीमैप पढ़ता है, इसलिए कुछ कॉर्ड में Ctrl की जगह <kbd>⌘</kbd> से ज़्यादा फ़र्क़ है; उन्हें देखने के लिए ऊपर <em>macOS</em> चुनें। Emacs कीमैप हर प्लेटफ़ॉर्म पर एक जैसा है। Emacs कीमैप में Option की डेड कुंजियाँ (<kbd>Option</kbd>+<kbd>e</kbd>/<kbd>i</kbd>/<kbd>u</kbd>/<kbd>n</kbd>/<kbd>`</kbd>) OS उच्चारण-चिह्न बनाने के लिए पकड़ लेता है, इसलिए वहाँ <kbd>M-e</kbd> जैसे कुछ <kbd>M-</kbd> कॉर्ड कीबोर्ड से नहीं चलते। कमांड पैलेट तब भी काम करता है।",
} satisfies Translation<"keybindings">;
