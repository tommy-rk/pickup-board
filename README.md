<p align="center">
  <img src="./icons/icon-192.png" alt="Pickup Board Icon" width="96" height="96">
</p>

<h1 align="center">Pickup Board – Taxi &amp; Chauffeur</h1>

<p align="center">
  <strong>Free digital airport pickup sign for taxi, limousine &amp; chauffeur drivers.</strong><br>
  Maximum-size auto-fitting passenger names without mid-word breaks — works 100% offline on iPhone, iPad, Android &amp; Desktop.
</p>

<p align="center">
  <a href="https://pickupboard.kuczek.de/"><strong>Launch Web App (PWA)</strong></a>
  &nbsp;•&nbsp;
  <a href="https://play.google.com/store/apps/details?id=de.kuczek.pickupboard"><strong>Get Android App on Google Play</strong></a>
</p>

---

## Key Features

* **Maximum Readability Without Mid-Word Breaks:** Automatically calculates the largest possible font size across `Auto`, `1 Line`, `2 Lines`, or `3 Lines` while keeping every word intact.
* **5 High-Contrast Themes + Custom Brand Colors:** *Airport Signal* (Yellow/Black), *OLED Black*, *Daylight*, *Night Mode* (warm amber), classic *Chalkboard* with wooden frame, plus *Custom Brand Colors* with 6 quick presets and live WCAG contrast check.
* **Custom Company Logo & Icons:** Choose built-in Taxi, Airport, VIP, or Hotel icons — or upload your own company logo directly from your photo library.
* **Pinned Favorites & 1-Tap Flight Status:** Pin up to 5 recurring guests or hotel shuttles at the top of your history, and check live flight status with one tap whenever a flight number is entered.
* **100% Offline Ready (PWA):** Works reliably inside airport terminals and underground garages without mobile reception, and keeps the display awake via the Screen Wake Lock API.
* **74 Languages (77 Locales) Built In:** Automatically matches your device language across every Android OS & Material 3 locale — including Simplified & Traditional Chinese (`zh`, `zh-Hant`), Brazilian & European Portuguese (`pt`, `pt-PT`), Serbian Cyrillic & Latin (`sr`, `sr-Latn`), plus full RTL layout for Arabic, Hebrew, Persian, and Urdu.
* **Recent Passengers History:** Quick-select chips for up to 5 pinned favorites plus the last 5 passengers including flight number or company details.

---

## Install on iPhone & iPad (Free, Fullscreen & Offline)

1. Open **[https://pickupboard.kuczek.de/](https://pickupboard.kuczek.de/)** in **Safari**.
2. Tap the **Share** button → **Add to Home Screen**.
3. Launch **Pickup Board** directly from your Home Screen — fullscreen, offline-capable, and ready in 1 second.

> **Using Android?** Download the native **[Pickup Board app on Google Play](https://play.google.com/store/apps/details?id=de.kuczek.pickupboard)** for automatic 100% display brightness and the built-in offline camera OCR name scanner.

---

## Magic Board Links (For Dispatchers & WhatsApp)

Send a ready-to-display pickup board link directly to a chauffeur via WhatsApp or SMS — tapping the link opens the fullscreen sign immediately. Parameters are encoded in the URL fragment (`#...`), so passenger names stay **100% client-side** and are never sent to web servers or analytics:

```text
https://pickupboard.kuczek.de/#name=Peter+Wolf&sub=LH+402&theme=airport&show=1
```

| Parameter | Values | Description |
| :--- | :--- | :--- |
| `name` | Any text | Passenger name (e.g. `Peter+Wolf`) |
| `sub` / `flight` | Any text | Optional flight number, company, or note (e.g. `LH+402`) |
| `theme` | `airport`, `oled`, `daylight`, `night`, `chalkboard`, `custom` | Optional color theme |
| `bg` / `fg` | 6-digit hex (e.g. `0D1B2A`, `E0B84C`) | Optional custom brand background & text colors (with `theme=custom`) |
| `lines` | `auto`, `1`, `2`, `3` | Optional line layout |
| `show` | `1` | Opens fullscreen board immediately |

---

## Privacy & Anonymous Analytics

Passenger names, flight numbers, and uploaded logos stay **on your device** and are never sent to analytics or crash reporting. *(Exception: if an Android recipient without the app taps **Install App on Google Play** on the prompt for a shared link, the board text is forwarded via Google Play's Install Referrer so the freshly installed app opens the sign automatically; tapping **Continue in browser (PWA)** keeps everything 100% client-side in the URL `#` fragment.)* Anonymous usage statistics (Google Analytics 4) are **enabled by default** to help improve the app and can be **disabled at any time** via the toggle at the bottom of **Settings** (*Anonymous Usage Statistics*). When disabled, Google Analytics is not loaded at all.

---

## Feedback & Contact

Have a feature idea or found an issue? Send an email to **[pickupboard@kuczek.de](mailto:pickupboard@kuczek.de)** (or use the **Send Feedback & Ideas** button inside Settings).
