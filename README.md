# 🛠️ ZORG-Ω: Data Grabber
**The companion extension for the ZORG-Ω Cadmium Harvester suite.**



## 📖 Overview
The **ZORG-Ω Data Grabber** is a specialized utility designed to simplify the extraction of session-specific data from Cadmium (Conference Harvester) floorplans. It captures the complex POST payloads and encrypted session cookies required to run the [ZORG-Ω Cadmium Scraper](https://github.com/YahiaHatab/zorg-cadmium-scraper) on Apify.

## ✨ Features
* **Zero-Config Extraction:** Automatically locates `EventID` and `EventKey` even if they are buried in the page source.
* **One-Click Copy:** Copies formatted strings directly to your clipboard for instant pasting into Apify.
* **Security First:** No data is sent to external servers; the extension only facilitates local clipboard copying for the user.

## 🚀 Installation (Developer Mode)
Since this tool is part of the ZORG-Ω internal suite, follow these steps to load it:

1. **Download** or clone this repository to your local machine.
2. Open Chrome/Brave and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (toggle in the top right).
4. Click **Load unpacked** and select the `zorg-browser-tools` folder.

## 🖱️ Usage
1. Open the floorplan of the event you wish to scrape.
2. Click the **ZORG-Ω** icon in your browser toolbar.
3. Click **"Execute Payload Copy"** and paste the result into your Apify Actor input.
4. Click **"Execute Cookie Copy"** and paste the result into the Cookie field on Apify.

---
**Developed by YahiaHatab** *Optimized for use with Linux Mint and the ZORG-Ω Extraction Protocol.*