// Hindi strings for features; English source: src/i18n/strings/en/features.ts.
import type { Translation } from "../../ui";

export default {
  index: {
    title: "सुविधाएँ — Editora",
    description:
      "कीबोर्ड से चलने वाले एडिटर Editora की सभी {total} सुविधाएँ: कमांड और कीमैप, संपादन, लैंग्वेज सर्वर, चलाना और डीबग, Git, पूर्वावलोकन और प्रोजेक्ट मैप।",
    heading: "सुविधाएँ",
    lead: 'Editora जो कुछ करता है, सब {groups} क्षेत्रों की {total} सुविधाओं में। हर कार्ड विवरण और <a href="{docs}">दस्तावेज़</a> के लिंक वाला एक पेज खोलता है, या सबको <a href="/screenshots">स्क्रीनशॉट गैलरी</a> में देखें।',
    jumpLabel: "सुविधा क्षेत्र",
    projectMap: "प्रोजेक्ट मैप",
  },
  page: {
    title: "{title} — Editora",
    allFeatures: "← सभी सुविधाएँ",
    openShot: "पूरे आकार का स्क्रीनशॉट खोलें",
    shotSoon: "स्क्रीनशॉट जल्द आ रहा है",
    moreIn: "{group} में और",
  },
  shotAlt: "Editora में {title}",
  groups: {
    "Keyboard & commands": "कीबोर्ड और कमांड",
    Editing: "संपादन",
    "Code intelligence": "कोड इंटेलिजेंस",
    "Run & debug": "चलाना और डीबग",
    "Git & diff": "Git और अंतर",
    "Docs & diagrams": "दस्तावेज़ और आरेख",
    "Workspace & files": "वर्कस्पेस और फ़ाइलें",
    "Customization & extensibility": "अनुकूलन और विस्तार",
  },
} satisfies Translation<"features">;
