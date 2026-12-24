// Hindi strings for keymaps; English source: src/i18n/strings/en/keymaps.ts.
import type { Translation } from "../../ui";

export default {
  highlight: "कीमैप हाइलाइट करें",
  default: "(डिफ़ॉल्ट)",
  action: "कार्रवाई",
  notBound: "असाइन नहीं",
  actions: {
    palette: "कमांड पैलेट",
    save: "सहेजें",
    goToFile: "फ़ाइल पर जाएँ",
    findInFile: "फ़ाइल में खोजें",
    findInFiles: "फ़ाइलों में खोजें",
    replace: "बदलें",
    toggleComment: "टिप्पणी टॉगल करें",
    duplicateLine: "पंक्ति डुप्लिकेट करें",
    moveLineUp: "पंक्ति ऊपर ले जाएँ",
    undo: "पूर्ववत करें",
    goToDefinition: "परिभाषा पर जाएँ",
    goToLine: "पंक्ति पर जाएँ",
  },
  note: "Windows/Linux के कॉर्ड दिखाए गए हैं; macOS पर ज़्यादातर <kbd>&#8984;</kbd> इस्तेमाल होता है। Emacs डिफ़ॉल्ट कीमैप है और अपना संकेतन रखता है: <kbd>C-</kbd> यानी Ctrl और <kbd>M-</kbd> यानी Alt (macOS पर Option)। हर बाइंडिंग सेटिंग्स में बदली जा सकती है, और खाली सेल का मतलब बस इतना है कि वह कीमैप उस कार्रवाई को पैलेट पर छोड़ देता है।",
} satisfies Translation<"keymaps">;
