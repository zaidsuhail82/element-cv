<p align="center"><img src="store/element-cv-icon-512.png" width="128" alt="Element CV icon"></p>

<h1 align="center">Element CV</h1>

<p align="center">A free CV and résumé maker for the web and Android.<br>UK, US and European templates, live preview, and PDFs that ATS systems can read.</p>

## What it does

- Six templates: UK, US and European, each in a one page and a two page version, filled with sample text and writing tips
- Live A4 or US Letter preview, laid out page by page exactly as the PDF will look
- Colours, heading styles, fonts, sizes and spacing, plus "fit to 1 page" and "fit to 2 pages"
- Save your own designs as templates and keep as many CVs as you like
- Text based, single column PDFs with real spaces between words, checked with four different PDF text readers
- Everything stays on the device: no accounts, no tracking, no server

## How it is built

- One HTML file, plain JavaScript and CSS, no framework
- The PDF is drawn word by word from the laid out page with jsPDF, using embedded subset fonts (cut down from Inter, Roboto, Source Sans 3, Gelasio and Crimson Text; see www/fonts/licenses)
- Android app wrapped with Capacitor, with native save and share for PDFs
- GitHub Actions builds the test APK and the Play Store bundle on every push, and publishes the website to GitHub Pages

## Folders

- `www/` the app
- `android/` the Android project
- `store/` Play Store listing text and images
- `.github/workflows/` builds for Android and the website

## Build the Android app on your own computer

```
npm ci
npx cap sync android
cd android
./gradlew assembleDebug
```

Needs Node 24, Java 21 and the Android SDK.

## Licence

© 2026 Muhammad Zaid Suhail. All rights reserved.

Fonts are under the SIL Open Font License. jsPDF is under the MIT License.
