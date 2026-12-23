<div align="center">

```text
███████╗██╗  ██╗ █████╗     ██████╗  █████╗ ██████╗ ██╗  ██╗
██╔════╝╚██╗██╔╝██╔══██╗    ██╔══██╗██╔══██╗██╔══██╗██║ ██╔╝
█████╗   ╚███╔╝ ███████║    ██║  ██║███████║██████╔╝█████╔╝
██╔══╝   ██╔██╗ ██╔══██║    ██║  ██║██╔══██║██╔══██╗██╔═██╗
██║     ██╔╝ ██╗██║  ██║    ██████╔╝██║  ██║██║  ██║██║  ██╗
╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝    ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝
```

# 🦅 FXA DARK — Receipt & Token Bot

**Pixel-Perfect Payment Receipt Generator + Premium Token Economy**

**পিক্সেল-পারফেক্ট পেমেন্ট রসিদ জেনারেটর + প্রিমিয়াম টোকেন সিস্টেম**

<br />

![Version](https://img.shields.io/badge/VERSION-1.0.0-brightgreen?style=for-the-badge&labelColor=0d1117)
![Platform](https://img.shields.io/badge/PLATFORM-TELEGRAM%20BOT-00bfff?style=for-the-badge&labelColor=0d1117)
![Runtime](https://img.shields.io/badge/RUNTIME-NODE.JS%2018%2B-3c873a?style=for-the-badge&labelColor=0d1117)
![Renderer](https://img.shields.io/badge/RENDERER-PUPPETEER%20HTML-ff8c00?style=for-the-badge&labelColor=0d1117)
![UI](https://img.shields.io/badge/UI-REPLY%20KEYBOARD-ff1493?style=for-the-badge&labelColor=0d1117)
![Author](https://img.shields.io/badge/AUTHOR-ASHIKUR%20FXA-dc143c?style=for-the-badge&labelColor=0d1117)

</div>

---

> [!WARNING]
> ### ⚠️ Disclaimer / দাবিত্যাগ
>
> **🇬🇧 English**
> This bot is built strictly for **educational and UI/UX demonstration purposes**.  
> It demonstrates how HTML templates are rendered into images via Puppeteer  
> and how a referral/token economy can be implemented in Telegram.
>
> **🇧🇩 বাংলা**
> এই বটটি সম্পূর্ণভাবে **শিক্ষামূলক ও UI/UX ডেমোন스트্রেশনের উদ্দেশ্যে** তৈরি করা হয়েছে।  
> এটি দেখায় কীভাবে Puppeteer দিয়ে HTML টেমপ্লেটকে ছবিতে রূপান্তর করা যায় এবং  
> টেলিগ্রামে রেফারেল/টোকেন সিস্টেম চালানো যায়।
>
> ❌ Misuse for fraud, forgery, or illegal activity is strictly prohibited.

---

## 📋 সূচিপত্র — Table of Contents

| # | Section | বাংলা নাম |
|:---:|---|---|
| **01** | Project Overview | প্রজেক্ট পরিচিতি |
| **02** | How the Bot Works | বট কীভাবে কাজ করে |
| **03** | Token & Referral System | টোকেন ও রেফারেল সিস্টেম |
| **04** | Menu System | মেনু সিস্টেম |
| **05** | Receipt Rendering Engine | রসিদ রেন্ডারিং ইঞ্জিন |
| **06** | Tech Stack & Architecture | প্রযুক্তি ও আর্কিটেকচার |
| **07** | Project File Structure | ফাইল স্ট্রাকচার |
| **08** | Environment Variables | এনভায়রনমেন্ট ভেরিয়েবল |
| **09** | Installation & Setup | ইনস্টলেশন ও সেটআপ |
| **10** | Deployment Guide | ডিপ্লয়মেন্ট গাইড |
| **11** | Admin Panel Guide | অ্যাডমিন প্যানেল গাইড |
| **12** | Troubleshooting & FAQ | সমস্যা ও সমাধান |
| **13** | Security & Best Practices | নিরাপত্তা ও নীতিমালা |

---

## 01 — প্রজেক্ট পরিচিতি
## Project Overview

### 🇬🇧 English

**FXA DARK Receipt Bot** is a single-file, production-ready **Telegram Bot** built with:

- **Node.js 18+**
- **Puppeteer** (headless Chromium for HTML → PNG)
- **Telegram Bot API** (long polling)
- **JSON** storage (`users.json`)

### 🇧🇩 বাংলা

**FXA DARK Receipt Bot** হলো একটি সিঙ্গেল-ফাইল, প্রোডাকশন-রেডি **Telegram Bot**, যা তৈরি হয়েছে:

- **Node.js 18+**
- **Puppeteer** (HTML থেকে PNG রেন্ডার করতে)
- **Telegram Bot API** (long polling)
- **JSON** স্টোরেজ (`users.json`)

---

### ✨ প্রধান ফিচারসমূহ
### Key Features

| Feature | বিবরণ |
|---|---|
| 💳 **3 Payment Gateways** | bKash · Nagad · Rocket |
| 🎨 **HTML → Image Engine** | Puppeteer Chromium, 3× device scale, crisp Bengali fonts |
| 🎹 **Persistent Reply Keyboard** | Typing area থেকে ওপেন হয়, ইংরেজি লেবেল, রঙিন ইমোজি |
| 🗣️ **Bengali Bot Responses** | সব উত্তর, প্রম্পট ও কনফার্মেশন বাংলায় |
| 💎 **Premium Token System** | প্রথম তৈরি ফ্রি, পরবর্তী প্রতিটি তৈরিতে ১০ টোকেন |
| 🎁 **Referral Economy** | প্রতি রেফারেলে +৫ টোকেন (২ জন = আরও ১টি তৈরি) |
| 👑 **Admin Panel** | All-User Broadcast · Bot Statistics · Menu Control |
| 💾 **JSON Persistence** | `users.json`-এ টোকেন, রেফারেল ও ট্রায়াল ডেটা |

---

## 02 — বট কীভাবে কাজ করে
## How the Bot Works

### 🔹 ইউজার ফ্লো / User Journey

```text
User sends /start
        │
        ▼
┌──────────────────────────────────────┐
│  Disclaimer + Main Reply Keyboard    │
│  ডিসক্লেইমার + মূল Reply Keyboard     │
└──────────────────────────────────────┘
        │
        ▼
User taps: 💳 bKash · 🟠 Nagad · 🚀 Rocket
        │
        ▼
┌──────────────────────────────────────┐
│  Check: Is this the 1st creation?    │
│  চেক: এটি প্রথম তৈরি কি না?           │
└──────────────────────────────────────┘
        │
        ├── YES ──► 🎉 Free Trial applied (0 tokens)
        │           ফ্রি ট্রায়াল প্রয়োগ (০ টোকেন)
        │
        └── NO  ──► 💎 Need 10 Tokens
                    ├── Tokens ≥ 10  ──► Deduct 10 tokens
                    └── Tokens <  10  ──► ❌ Insufficient + Refer link
        │
        ▼
┌──────────────────────────────────────┐
│  Ask 11-digit phone number           │
│  ১১ ডিজিটের ফোন নম্বর চাওয়া হয়        │
└──────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────┐
│  Ask amount (e.g. 1500)              │
│  টাকার পরিমাণ চাওয়া হয়                 │
└──────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────┐
│  If Rocket → also ask Receiver No.   │
│  Rocket হলে → রিসিভার নম্বরও চাওয়া    │
└──────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────┐
│  Puppeteer renders HTML → PNG (3×)   │
│  HTML রেন্ডার হয়ে PNG স্ক্রিনশট তৈরি   │
└──────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────┐
│  Send receipt image + TxID + Menu    │
│  রসিদ + TxID + মূল মেনু পাঠানো হয়      │
└──────────────────────────────────────┘
```

---

### 🔹 রেফারেল ফ্লো / Referral Flow

```text
User A shares:
https://t.me/<BotUsername>?start=ref_<UserA_ID>
        │
        ▼
User B clicks link
Telegram sends /start ref_<UserA_ID>
        │
        ▼
┌──────────────────────────────────────┐
│  Is User B brand new?                │
│  User B কি একদম নতুন?                 │
└──────────────────────────────────────┘
        │
        ├── YES ──► User A gets +5 tokens
        │           User B linked via referredBy
        │
        └── NO  ──► Ignored (anti-abuse)
        │
        ▼
User A instantly receives a Bengali notification
ইউজার A সাথে সাথে বাংলায় নোটিফিকেশন পায়
```

---

## 03 — টোকেন ও রেফারেল সিস্টেম
## Token & Referral System

| নিয়ম / Rule | মান / Value | বিবরণ |
|---|---:|---|
| 🆓 **প্রথম তৈরি / First Creation** | **Free** | প্রথম রসিদ তৈরি সম্পূর্ণ ফ্রি |
| 💳 **তৈরির খরচ / Creation Cost** | **10 Tokens** | রসিদ সফল হলেই কেবল কাটা হয় |
| 🎁 **রেফারেল বোনাস / Referral Bonus** | **+5 Tokens** | নতুন ইউজার রেফার লিংকে যোগ দিলেই সাথে সাথে যোগ হয় |
| 🎯 **প্রয়োজনীয় রেফারেল / Referrals Needed** | **2 Users** | ২ × ৫ = ১০ টোকেন = আরও ১টি তৈরি |

> [!TIP]
> **🇬🇧 English:** Tokens are deducted **only** at `finalizeReceipt()`.  
> If the user enters an invalid phone number or cancels midway, **no tokens are lost**.
>
> **🇧🇩 বাংলা:** টোকেন শুধুমাত্র `finalizeReceipt()`-এ কাটা হয়।  
> ভুল নম্বর দিলে বা মাঝপথে বাতিল করলে কোনো টোকেন নষ্ট হয় না।

---

## 04 — মেনু সিস্টেম
## Menu System

### 📱 Main Reply Keyboard

> Opens from the typing area (bottom of chat)  
> টাইপিং এরিয়ার নিচ থেকে ওপেন হয়

| Row | Button 1 | Button 2 |
|:---:|---|---|
| **1** | 💳 bKash | 🟠 Nagad |
| **2** | 🚀 Rocket | 👤 My Profile |
| **3** | 💰 My Balance | 🎁 Refer & Earn |
| **4** | 👑 Admin Panel *(admin only)* | |

---

### 👑 Admin Reply Keyboard

> Visible only to `ADMIN_ID`  
> শুধুমাত্র `ADMIN_ID`-এর জন্য দৃশ্যমান

| Row | Button | Action |
|:---:|---|---|
| **1** | 📢 All User Notifications | সব ইউজারকে ব্রডকাস্ট মেসেজ পাঠায় |
| **2** | 📥 Bot Statistics | মোট ইউজার, ট্রায়াল, টোকেন, রেফারেল স্ট্যাটস |
| **3** | 🔙 Back to Main Menu | মূল মেনুতে ফেরত |

---

### 🗣️ ভাষার নীতি / Language Philosophy

| Element | Language |
|---|---|
| Menu Buttons | 🇬🇧 English (with emoji stickers) |
| Bot Replies | 🇧🇩 Bengali (clean & professional) |
| Receipt Images | Native Bengali fonts (bKash/Nagad/Rocket) |

---

## 05 — রসিদ রেন্ডারিং ইঞ্জিন
## Receipt Rendering Engine

Puppeteer launches a headless Chromium instance and renders HTML templates with `deviceScaleFactor: 3` for ultra-crisp PNG images.

### 🎨 Template Styles

| Gateway | Primary Colors | Layout |
|---|---|---|
| 💳 **bKash** | `#e2136e` + `#009639` | Grid receipt + Reward section + Bottom bar |
| 🟠 **Nagad** | `#ee1c25` + `#ff9900` | Circular check icon + List rows + Home button |
| 🚀 **Rocket** | `#8a2be2` | Card layout + Tx info + SAVE / SHARE |

### 🖋️ Font Engine

```css
@import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap');

body {
  font-family: 'Hind Siliguri', sans-serif;
  width: 400px;
}
```

- Viewport → `400 × 850`, `deviceScaleFactor: 3`
- After `setContent()`, bot waits `1500 ms` for Google Fonts to load
- Final PNG → ~`1200 px` wide

---

## 06 — প্রযুক্তি ও আর্কিটেকচার
## Tech Stack & Architecture

| Layer | Technology |
|---|---|
| 🟢 **Runtime** | Node.js ≥ 18 |
| 🤖 **Bot Framework** | `node-telegram-bot-api` (Long Polling) |
| 🕷️ **Renderer** | `puppeteer` (Headless Chromium) |
| 🔐 **Config** | `dotenv` |
| 🎲 **Utilities** | `crypto` (TxID), `fs` (JSON save) |
| 💾 **Storage** | `users.json` (local JSON) |

---

## 07 — ফাইল স্ট্রাকচার
## Project File Structure

```bash
FXA-DARK-RECEIPT-BOT/
│
├── index.js          # Complete bot logic (single file)
├── package.json      # Dependencies & start script
├── .env              # BOT_TOKEN & ADMIN_ID (never commit)
├── users.json        # Auto-created user database
└── README.md         # This documentation
```

> [!CAUTION]
> কখনো `.env` বা `users.json` GitHub-এ কমিট করবেন না।  
> Never commit `.env` or `users.json` to GitHub — add them to `.gitignore`.

---

## 08 — এনভায়রনমেন্ট ভেরিয়েবল
## Environment Variables

Create a `.env` file in the project root:

```env
BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrSTUvwxYZ
ADMIN_ID=8370261764
```

| Key | Required | Description |
|---|:---:|---|
| `BOT_TOKEN` | ✅ Yes | Telegram Bot Token from **@BotFather** |
| `ADMIN_ID` | ✅ Yes | Your numeric Telegram ID (comma-separated for multiple) |

> 💡 আপনার নিউমেরিক আইডি পেতে **@userinfobot**-এ `/start` পাঠান।

---

## 09 — ইনস্টলেশন ও সেটআপ
## Installation & Setup

### 🔹 ধাপ ১ — বট তৈরি করুন / Step 1 — Create Your Bot

1. Telegram → **@BotFather**
2. Send `/newbot`
3. Give a display name (e.g. `FXA DARK Receipt Bot`)
4. Give a username ending in `bot`
5. Copy the **BOT_TOKEN**

---

### 🔹 ধাপ ২ — ক্লোন ও ইনস্টল / Step 2 — Clone & Install

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
npm install
```

> [!NOTE]
> **Puppeteer** স্বয়ংক্রিয়ভাবে Chromium (~170 MB) ডাউনলোড করে।  
> Linux সার্ভারে নিচের লাইব্রেরিগুলো ইনস্টল করুন:
>
> ```bash
> sudo apt-get update && sudo apt-get install -y \
>   ca-certificates fonts-liberation libatk-bridge2.0-0 libatk1.0-0 \
>   libcups2 libdrm2 libgbm1 libgtk-3-0 libnss3 libxcomposite1 \
>   libxdamage1 libxfixes3 libxrandr2 libxss1 libasound2
> ```

---

### 🔹 ধাপ ৩ — `.env` কনফিগার / Step 3 — Configure `.env`

```bash
cp .env.example .env
nano .env
```

Add:

```env
BOT_TOKEN=...
ADMIN_ID=...
```

---

### 🔹 ধাপ ৪ — বট চালু করুন / Step 4 — Start the Bot

```bash
npm start
# or
node index.js
```

Expected output:

```text
[boot] FXA DARK Receipt Bot online.
       English menu + Bengali messages + Admin Broadcast active.
```

---

### 🔹 ধাপ ৫ — টেলিগ্রামে টেস্ট / Step 5 — Test on Telegram

| Action | Result |
|---|---|
| Send `/start` | Disclaimer + Main Reply Keyboard |
| Tap **💳 bKash** | Ask phone → amount → receipt image |
| Tap **👤 My Profile** | Show tokens & referral info |
| `/admin` | Admin Panel keyboard |

---

## 10 — ডিপ্লয়মেন্ট গাইড
## Deployment Guide

### ☁️ Option A — Render (Background Worker)

> Since the bot uses **long polling** (no HTTP server), deploy as a **Background Worker** on Render.

1. Push code to GitHub
2. Render Dashboard → **New +** → **Background Worker**
3. Connect repository
4. **Build Command:** `npm install`
5. **Start Command:** `npm start`
6. **Environment Variables:** `BOT_TOKEN`, `ADMIN_ID`
7. **Instance Type:** Starter / Free

> [!WARNING]
> `users.json` is stored on ephemeral disk. On redeploy, data may be lost.  
> For persistence → attach a **Persistent Disk** or migrate to PostgreSQL / Redis.

---

### 🖥️ Option B — VPS (Ubuntu / Debian)

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

sudo npm install -g pm2

cd /path/to/bot
pm2 start index.js --name "fxa-receipt-bot"
pm2 save
pm2 startup
```

---

### 📱 Option C — Termux (Android)

```bash
pkg update && pkg upgrade
pkg install nodejs git chromium
git clone https://github.com/your-username/your-repo.git
cd your-repo
npm install
nano .env
node index.js
```

---

## 11 — অ্যাডমিন প্যানেল গাইড
## Admin Panel Guide

### 🔹 Opening the Admin Panel

Send `/admin` **OR** tap **👑 Admin Panel** from main menu.

```text
📢 All User Notifications
📥 Bot Statistics
🔙 Back to Main Menu
```

---

### 🔹 Broadcasting to All Users

1. Tap **📢 All User Notifications**
2. Bot asks (in Bengali):  
   *"✍️ আপনি সব ইউজারকে কী মেসেজ পাঠাতে চান? নিচে লিখুন:"*
3. Type your message
4. Bot sends it to **every user ID** in `users.json`
5. Delay of `50 ms` between each send (anti-flood)

Final confirmation:

```text
✅ ব্রডকাস্ট সম্পন্ন
📤 পাঠানো হয়েছে: X
❌ ব্যর্থ: Y
```

> [!TIP]
> হাজার হাজার ইউজার থাকলে `broadcastMessage()`-এর ভেতর `setTimeout(r, 50)` কে `100` বা `150` করে দিন।  
> For thousands of users, increase the delay to `100–150 ms`.

---

### 🔹 Bot Statistics

| Metric | Meaning |
|---|---|
| 👥 Total Users | Unique users in `users.json` |
| 🎁 Free Trials Used | Users who used free trial |
| 💎 Total Tokens | Sum of all users' tokens |
| 🤝 Total Referrals | Sum of all referral counts |

---

## 12 — সমস্যা ও সমাধান
## Troubleshooting & FAQ

| সমস্যা / Problem | কারণ / Cause | সমাধান / Fix |
|---|---|---|
| `BOT_TOKEN missing` | `.env` নেই | `.env` বা Render env vars-এ বসান |
| `Admin access required` | `ADMIN_ID` সেট নেই | নিউমেরিক আইডি দিন |
| Admin Panel বাটন নেই | `ADMIN_ID` খালি | অন্তত একটি আইডি দিন |
| Puppeteer চালু হয় না | Chrome libs নেই | Step 2-এর সিস্টেম লাইব্রেরি ইনস্টল করুন |
| রসিদ সাদা/ফাঁকা | Fonts লোড হয়নি | `setTimeout(1500)` → `2500` করুন |
| Broadcast `chat not found` | ইউজার বট ব্লক করেছে | স্বাভাবিক — failed কাউন্ট বাড়বে |
| `users.json` হারায় | Ephemeral disk | Persistent Disk বা DB ব্যবহার করুন |
| Render-এ বট ঘুমায় | Free worker sleep | Paid instance / VPS / keep-alive |

---

## 13 — নিরাপত্তা ও নীতিমালা
## Security & Best Practices

- ✅ `.env` কখনো কমিট করবেন না — `.gitignore`-এ যোগ করুন
- ✅ `BOT_TOKEN` কারো সাথে শেয়ার করবেন না  
  *Never share your token — revoke via BotFather if leaked*
- ✅ শক্তিশালী `ADMIN_ID` ব্যবহার করুন
- ✅ সব ইনপুট ভ্যালিডেট করুন (`/^01\d{9}$/` এবং numeric amount)
- ✅ Broadcast-এ রেট লিমিট (`50 ms`) রাখুন
- ✅ `users.json` নিয়মিত ব্যাকআপ রাখুন
- ❌ কোনো আর্থিক প্রতারণায় ব্যবহার করবেন না  
  *Never use this bot for financial fraud*

---

<div align="center">

### ☠️ FXA DARK — RECEIPT & TOKEN BOT ☠️

**⚡ BUILT WITH NODE.JS · PUPPETEER · TELEGRAM API ⚡**

Made with ❤️ by **ASHIKUR FXA**

<br />

[![Telegram](https://img.shields.io/badge/Telegram-Official%20Channel-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/mafia_cyber_world)
[![Telegram](https://img.shields.io/badge/Telegram-Backup%20Channel-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/FXA_DARKBackup)

<br />

⭐ **যদি এই প্রজেক্টটি ভালো লাগে, GitHub-এ একটি Star দিন!** ⭐  
⭐ **If this project helped you, please give it a star on GitHub!** ⭐

</div>
