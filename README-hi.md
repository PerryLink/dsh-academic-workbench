# dsh-academic-workbench

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | **हिन्दी** | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness के लिए ऑडिट-योग्य शोध वर्कबेंच (skill-only प्लगइन): `/science` कमांड, `Academic research` प्रीसेट और तीन शोध वर्कफ़्लो स्किल्स प्रदान करता है।**

> संगतता: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · केवल स्किल

## त्वरित शुरुआत

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

आवश्यकतानुसार `dsh-research-pack` जैसे शोध प्लगइन जोड़ें और `Academic research` प्रीसेट या `/science` से कार्य शुरू करें।

## मुख्य क्षमताएँ

- **पांडुलिपि पूर्व-जाँच (`academic-submission`)**: उद्धरण सत्यापन, दावा जाँच, सांख्यिकीय ऑडिट और रिट्रैक्शन निगरानी।
- **अनुदान और नैतिकता (`academic-grant-ethics`)**: अनुदान प्रपत्र जाँच, IRB चेकलिस्ट, DMP और डेटासेट कार्ड।
- **व्यवस्थित समीक्षा (`academic-sr-meta`)**: PRISMA खोज लॉग, स्क्रीनिंग खाता और मेटा-विश्लेषण।

## कमांड और टूल

| प्रकार | नाम | विवरण |
| --- | --- | --- |
| स्लैश कमांड | `/science` | शोध वर्कबेंच मार्गदर्शन शुरू करें |
| प्रीसेट | `Academic research` | ऑडिट-योग्य शोध के लिए डिफ़ॉल्ट प्रीसेट |
| स्किल | `academic-submission` | पांडुलिपि पूर्व-जाँच और सबमिशन वर्कफ़्लो |
| स्किल | `academic-grant-ethics` | अनुदान, IRB, DMP और डेटासेट कार्ड वर्कफ़्लो |
| स्किल | `academic-sr-meta` | व्यवस्थित समीक्षा और मेटा-विश्लेषण वर्कफ़्लो |

## कॉन्फ़िगरेशन

कोई अतिरिक्त कॉन्फ़िगरेशन कुंजी आवश्यक नहीं है। विवरण के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सुरक्षा सीमाएँ और ज्ञात सीमाएँ

- कोई नया टूल, फ़ाइल I/O, नेटवर्क या बाहरी मॉडल कॉल नहीं जोड़ता।
- यदि कोई आवश्यक शोध प्लगइन अनुपस्थित हो, तो वह चरण स्पष्ट रूप से "not run" चिह्नित होता है।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) लाइसेंस के तहत प्रकाशित। Community plugin, not affiliated with DeepSeek.
