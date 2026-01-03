# 🌻 GJ CREATOR STUDIO ULTIMATE
### The Digital Weapon of Mass Construction for Grüne Jugend OÖ.

![Version](https://img.shields.io/badge/VERSION-ULTIMATE_V19-neon?style=for-the-badge&color=92ce25&labelColor=black)
![Status](https://img.shields.io/badge/STATUS-OPERATIONAL-red?style=for-the-badge)
![Vibe](https://img.shields.io/badge/VIBE-RADICAL-yellow?style=for-the-badge&labelColor=black)

> **"Canva war gestern. Wir besitzen unsere Produktionsmittel selbst."**

Das **GJ Creator Studio** ist eine maßgeschneiderte, web-basierte Design-Engine, entwickelt für den schnellen, radikalen und ästhetischen Social-Media-Output der Grünen Jugend Oberösterreich.

Es ermöglicht die Erstellung von hochqualitativen Sharepics, Event-Flyern und News-Updates in Sekunden – 100% CI-konform, aber mit maximaler kreativer Freiheit.

---

## ⚡ FEATURES

### 🎨 Design & Core
* **200+ Templates:** Von "Seriöser Pressearbeit" bis "Linksradikaler Shitpost".
* **Smart Search:** Finde jedes Template in Millisekunden (Tippe "Demo", "News" oder Code-Namen).
* **Drag & Drop Editor:** Dank `interact.js` lassen sich Elemente im "Edit-Mode" frei verschieben, skalieren und neu anordnen.
* **Inline Editing:** Klicke einfach auf den Text im Bild und schreibe los. What you see is what you get.

### 🛠️ Tools & Workflow
* **Mobile First:** Funktioniert auf dem Desktop und unterwegs am Handy (Auto-Zoom).
* **No Server Needed:** Läuft lokal im Browser oder via Vercel/Netlify. Keine Datenbank, kein Tracking.
* **Export Power:** * `PNG` für Instagram/Social Media (Pixel-Perfect).
    * `PDF` für den Druck (Flyer/Plakate).
* **Asset Management:** Lade eigene Bilder hoch, suche direkt via Unsplash oder füge QR-Codes on-the-fly hinzu.

### 🧠 AI Integration Ready
Das Tool ist optimiert für die Zusammenarbeit mit KI (ChatGPT/Perplexity). 
* **Button:** "Text ausblenden (für AI)" generiert leere Templates, die von KI gefüllt werden können.
* **Prompt-Ready:** Die Templates haben feste Codes (z.B. `news2Cover`), die du deiner KI füttern kannst, um fertige Inhalte zu generieren.

---

## 📂 DAS TEMPLATE ARSENAL (The Packs)

Das Studio ist modular aufgebaut. Aktuell sind folgende **Content Packs** installiert:

### 🏛️ BASIS & PRESSE
* **Corporate V1:** Der klassische GJ-Look (Grün/Weiß/Lila).
* **Presse V12:** Statements, Schlagzeilen und Zitate für seriöse Arbeit.

### 📰 NEWS ROOM
* **News V14 (Recap):** Wochenrückblicke, Good News, Maps.
* **Reporting V15:** Tagesaktuelle Berichte mit Quellenangabe (Standard, Breaking, Dark Mode).
* **News 2.0:** Moderne 3-Slide-Serien (Hook -> Fakten -> Meinung).

### 🔥 AKTION & THEORIE
* **Radical V18:** Marxistische Theorie, Klassenkampf, Antifa-Ästhetik.
* **Campaign V9:** Wahlkampf-Tools, Vergleiche, Timelines.
* **Education V17:** Argumentations-Hilfen, Spickzettel, Demo-Starter-Packs.

### 🎨 KUNST & SOCIAL
* **Visual Impact V19:** Brutalismus, riesige Typo, Zine-Style.
* **Creative Events V10:** Glitch, Torn Paper, Sci-Fi HUDs.
* **Viral V16:** Fake UIs (iOS, Spotify, Tinder), Memes und Meta-Humor.

---

## 🚀 SCHNELLSTART (Quickstart)

### Option A: Lokal (Offline)
1.  Lade diesen Ordner herunter.
2.  Öffne `index.html` in Chrome, Safari oder Firefox.
3.  Fertig.

### Option B: Hosting (Fürs Team)
1.  Zieh den Ordner per Drag & Drop in **Netlify Drop** oder pushe ihn auf **Vercel**.
2.  Setze optional den Passwort-Schutz in `script.js` (Variable `APP_PASSWORD`).
3.  Teile den Link mit deiner Ortsgruppe.

---

## 🕹️ BEDIENUNGSANLEITUNG

### 1. Template wählen
Nutze die **Sidebar** oder die **Suchleiste** (z.B. "Kekse"), um ein Layout zu laden.

### 2. Bild & Text anpassen
* **Bild:** Klicke "Datei hochladen" oder nutze die Unsplash-Suche. Ziehe am Zoom/X/Y Regler.
* **Text:** Klicke direkt in das Vorschaubild auf den Text. Tippe los.
* **Styling:** Nutze die Text-Tools (Fett, Farbe, Capslock, Hintergrund-Marker).

### 3. Der "Edit Mode" (🔓)
Klicke oben auf **"🔒 EDIT: AUS"**. Der Button wird rot (**"🔓 EDIT: AN"**).
* Jetzt kannst du **Elemente mit der Maus verschieben**.
* Ziehe an den Rändern, um Textboxen **größer/breiter** zu machen.
* Klicke wieder auf den Button, um zu sperren und Text zu bearbeiten.

### 4. Export
Klicke auf **DOWNLOAD PNG**. Das Bild landet in deinem Download-Ordner.

---

## 🤖 DER AI-WORKFLOW (Perplexity)

Um Zeit zu sparen, nutze diesen Prompt in Perplexity oder ChatGPT:

> *"Du bist Social Media Manager der GJ. Recherchiere die News der Woche. Ich nutze das GJ Creator Studio. Wähle für jede News das passende Template (z.B. 'repBreak' für Skandale, 'newsWGood' für Positives) und gib mir Headline + Text."*

Kopiere das Ergebnis einfach in das Tool. **Produktionszeit für einen Wochenrückblick: < 5 Minuten.**

---

## 🛠️ TECH STACK

Dieses Projekt wurde mit **Vanilla Web Technologies** gebaut, um maximal langlebig und wartungsfrei zu sein. Keine `npm install` Hölle.

* **HTML5 structure:** Semantisch und sauber.
* **CSS3 Variables:** Zentrales Farbmanagement (`--gj-neon`, `--gj-dark`, etc.).
* **JavaScript (ES6):** Modulare Logik (`templates.js` enthält die Layouts).
* **Libraries:**
    * `html-to-image`: Für den Screenshot-Export.
    * `interact.js`: Für Drag & Drop / Resizing.
    * `qrcode.js`: Für schnelle QR-Codes.

---

## ⚠️ LIZENZ & CREDITS

**Developed for:** Grüne Jugend Oberösterreich (GJ OÖ).
**Mission:** System Change not Climate Change.
**License:** Open Source for Activists. Steal this tool, but not our future.

> *"Wir haben eine Welt zu gewinnen."*

---

**© 2025 GJ CREATOR STUDIO ULTIMATE**# GJPC
