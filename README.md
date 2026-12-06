# Rojgar Sangam Tools

भर्ती और Admission फॉर्म भरने वाले छात्रों और उम्मीदवारों के लिए 12 फ्री ऑनलाइन PDF और फ़ोटो Tools। हर Tool मोबाइल, टैबलेट और कंप्यूटर के ब्राउज़र में चलता है। आपको साइन-अप नहीं करना पड़ता, ऐप इंस्टॉल नहीं करना पड़ता और फ़ाइल किसी सर्वर पर अपलोड नहीं होती।

**वेबसाइट:** [tools.rojgarsangam.in](https://tools.rojgarsangam.in)

**नए बदलाव:** [Releases](https://github.com/sanjeevkumarambn/tools/releases)

---

## PDF Tools

- [Merge PDF](https://tools.rojgarsangam.in/tools/merge-pdf): कई PDF को एक PDF में जोड़ें। हर पेज की छोटी फ़ोटो देखें, पेज हटाएँ और क्रम बदलें।
- [Split PDF](https://tools.rojgarsangam.in/tools/split-pdf): PDF को रेंज, साइज़ (जैसे 2 MB), चुने हुए पेज, Bookmark या खाली पेज से बाँटें।
- [Compress PDF](https://tools.rojgarsangam.in/tools/compress-pdf): PDF को लक्ष्य साइज़ (जैसे 200 KB) तक घटाएँ और पहले-बाद की तुलना देखें।
- [Word to PDF](https://tools.rojgarsangam.in/tools/word-to-pdf): DOC और DOCX फ़ाइल को PDF बनाएँ। हिंदी का टेक्स्ट सही दिखता है।
- [JPG to PDF](https://tools.rojgarsangam.in/tools/jpg-to-pdf): JPG, PNG, WebP, HEIC और TIFF इमेज से PDF बनाएँ।
- [PDF to JPG](https://tools.rojgarsangam.in/tools/pdf-to-jpg): PDF के चुने हुए पेज को JPG, PNG या WebP इमेज में बदलें।

## फ़ोटो और फॉर्म Tools

- [Remove Background](https://tools.rojgarsangam.in/tools/remove-bg): फ़ोटो का बैकग्राउंड हटाएँ, नया रंग या फ़ोटो लगाएँ और साइज़, DPI व KB तय करें।
- [Image Resizer](https://tools.rojgarsangam.in/tools/image-resizer): इमेज का नाप px, mm, cm या प्रतिशत में बदलें और KB की सीमा तय करें।
- [Age Calculator](https://tools.rojgarsangam.in/tools/age-calculator): जन्म तारीख़ से सही उम्र निकालें और OBC, SC, ST, PwBD की छूट के साथ भर्ती की उम्र सीमा जाँचें।
- [Name and DOB on Photo](https://tools.rojgarsangam.in/tools/name-dob-on-photo): फ़ोटो पर नाम और जन्म तारीख़ की पट्टी लगाएँ। नाप, DPI और KB की सीमा तय करें।
- [Photo and Signature Joiner](https://tools.rojgarsangam.in/tools/photo-signature-joiner): फ़ोटो और हस्ताक्षर को Crop करें, एक इमेज में जोड़ें या अलग-अलग डाउनलोड करें।
- [Percentage and CGPA Converter](https://tools.rojgarsangam.in/tools/percentage-cgpa-converter): CGPA, SGPA और अंकों से प्रतिशत निकालें और प्रतिशत से CGPA भी।

---

## खास बातें

- सभी Tools फ्री हैं और किसी Tool में Watermark नहीं लगता।
- पूरा पेज हिंदी में है, हर विकल्प का मतलब पेज पर लिखा है।
- Image वाले Tools में नाप, DPI और KB की सीमा आप खुद तय करते हैं।
- मोबाइल पर सारे विकल्प आसानी से खुलते हैं।

---

## Tech Stack

- HTML, CSS (Pure CSS) और JavaScript, कोई Framework नहीं
- Static होस्टिंग (Cloudflare Pages), GitHub Repo से Deploy
- PDF के लिए PDF-Lib, PDF.js, pako और JSZip
- Word फ़ाइल के लिए docx-preview और html2canvas
- इमेज के लिए Canvas API, heic2any (HEIC) और UTIF (TIFF)
- Remove Background के लिए ONNX Runtime Web
- कोई Backend नहीं, कोई Database नहीं, कोई Server नहीं

---

## Privacy

हर Tool फ़ाइल को यूज़र के ब्राउज़र में ही प्रोसेस करता है। कोई फ़ाइल किसी सर्वर पर अपलोड नहीं होती। साइट यूज़र का कोई निजी डेटा सेव नहीं करती। Remove Background पहली बार चलाने पर ब्राउज़र में AI मॉडल डाउनलोड करता है, पर फ़ोटो अपलोड नहीं करता। कुछ Tools आपकी सेटिंग (जैसे नाप और रंग) सिर्फ़ आपके ब्राउज़र की मेमोरी में रखते हैं।

---

## संपर्क

ईमेल: support@rojgarsangam.in

[Sanjeev Kumar](https://rojgarsangam.in/about-us/) ने इसे बनाया है, उत्तर प्रदेश, भारत।
