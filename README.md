<div align="center">

~~~text
███████╗██╗  ██╗ █████╗     ██████╗  █████╗ ██████╗ ██╗  ██╗
██╔════╝╚██╗██╔╝██╔══██╗    ██╔══██╗██╔══██╗██╔══██╗██║ ██╔╝
█████╗   ╚███╔╝ ███████║    ██║  ██║███████║██████╔╝█████╔╝ 
██╔══╝   ██╔██╗ ██╔══██║    ██║  ██║██╔══██║██╔══██╗██╔═██╗ 
██║     ██╔╝ ██╗██║  ██║    ██████╔╝██║  ██║██║  ██║██║  ██╗
╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝    ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝
~~~

# 🦅 FXA DARK — Receipt & Token Bot

### 💳 Pixel-Perfect Payment Receipt Generator + Premium Token Economy
### 💳 পিক্সেল-পারফেক্ট পেমেন্ট রসিদ জেনারেটর + প্রিমিয়াম টোকেন সিস্টেম

![Version](https://img.shields.io/badge/VERSION-1.0.0-brightgreen?style=for-the-badge&labelColor=0d1117)
![Platform](https://img.shields.io/badge/PLATFORM-TELEGRAM%20BOT-00bfff?style=for-the-badge&labelColor=0d1117)
![Runtime](https://img.shields.io/badge/RUNTIME-NODE.JS%2018%2B-3c873a?style=for-the-badge&labelColor=0d1117)
![Engine](https://img.shields.io/badge/RENDER-PUPPETEER%20HTML-ff8c00?style=for-the-badge&labelColor=0d1117)
![UI](https://img.shields.io/badge/UI-REPLY%20KEYBOARD-ff1493?style=for-the-badge&labelColor=0d1117)
![Author](https://img.shields.io/badge/AUTHOR-ASHIKUR%20FXA-dc143c?style=for-the-badge&labelColor=0d1117)

---

> ⚠️ **DISCLAIMER / দাবিত্যাগ (শিক্ষামূলক উদ্দেশ্য):**  
> **English:** This bot is built strictly for **educational and UI/UX demonstration purposes**. It demonstrates how HTML templates can be rendered into images via Puppeteer and how a referral/token economy works in Telegram. Misuse for fraud, forgery, or illegal activity is strictly prohibited.  
> **বাংলা:** এই বটটি সম্পূর্ণভাবে **শিক্ষামূলক ও UI/UX ডেমোন스트্রেশনের উদ্দেশ্যে** তৈরি করা হয়েছে। এটি দেখায় কীভাবে Puppeteer দিয়ে HTML টেমপ্লেটকে ইমেজে রূপান্তর করা যায় এবং টেলিগ্রামে রেফারেল/টোকেন ইকোনমি চালানো যায়। কোনো ধরনের প্রতারণা বা অবৈধ কাজে ব্যবহার কঠোরভাবে নিষিদ্ধ এবং তার দায়ভার সম্পূর্ণ ইউজারের।

</div>

---

## 📋 সূচিপত্র / Table of Contents

| নম্বর / No. | অংশ / Section |
|:---:|---|
| **01** | 🌟 প্রজেক্ট পরিচিতি / Project Overview |
| **02** | 🧠 বট কীভাবে কাজ করে / How the Bot Works |
| **03** | 💎 টোকেন ও রেফারেল সিস্টেম / Token & Referral System |
| **04** | 🎛️ মেনু সিস্টেম / Menu System |
| **05** | 🖼️ রসিদ রেন্ডারিং ইঞ্জিন / Receipt Rendering Engine |
| **06** | 🏗️ প্রযুক্তি ও আর্কিটেকচার / Tech Stack |
| **07** | 📂 ফাইল স্ট্রাকচার / Project File Structure |
| **08** | ⚙️ এনভায়রনমেন্ট ভেরিয়েবল / Environment Variables |
| **09** | 🚀 ইনস্টলেশন ও সেটআপ / Installation & Setup |
| **10** | 🌐 ডিপ্লয়মেন্ট / Deployment Guide |
| **11** | 👑 অ্যাডমিন গাইড / Admin Panel Guide |
| **12** | 🐛 সমস্যা ও সমাধান / Troubleshooting & FAQ |
| **13** | 🔒 নিরাপত্তা / Security & Best Practices |

---

## 01 🌟 প্রজেক্ট পরিচিতি / Project Overview

**FXA DARK Receipt Bot** হলো একটি সিঙ্গেল-ফাইল, প্রোডাকশন-রেডি **Telegram Bot**, যা **Node.js**, **Puppeteer** এবং **Telegram Bot API** দিয়ে তৈরি।

**FXA DARK Receipt Bot** is a single-file, production-ready **Telegram Bot** powered by **Node.js**, **Puppeteer**, and the **Telegram Bot API**.

### ✨ এই বট কী করতে পারে? / What can this bot do?

- 💳 **bKash, Nagad ও Rocket**-এর রিয়ালিস্টিক পেমেন্ট রসিদ PNG ছবি হিসেবে তৈরি করে।  
  *Generates realistic payment receipts as PNG images for **bKash**, **Nagad**, and **Rocket**.*
- 🎨 **পিক্সেল-পারফেক্ট HTML/CSS রেন্ডারিং** — 3x ডিভাইস স্কেল ফ্যাক্টর ও বাংলা ফন্ট (`Hind Siliguri`) সহ।  
  *Pixel-perfect HTML/CSS rendering with 3x device scale and Bengali fonts.*
- 🎹 **পার্সিস্টেন্ট Reply Keyboard** যা টাইপিং এরিয়ার নিচ থেকে ওপেন হয় (বাটনের নাম ইংরেজিতে, কালারফুল ইমোজি সহ)।  
  *Persistent Reply Keyboard that opens from the typing area (English button labels with colorful emojis).*
- 🗣️ **বটের সব উত্তর-প্রতিক্রিয়া বাংলায়** — চমৎকার, প্রফেশনাল ও সহজ ভাষায়।  
  *All bot responses, prompts, and confirmations are in clean Bengali.*
- 💎 **প্রিমিয়াম টোকেন সিস্টেম** — প্রথম রসিদ তৈরি ফ্রি; পরবর্তী প্রতিটি তৈরিতে **১০ টোকেন**।  
  *Premium Token System — 1st creation free; subsequent creations cost **10 tokens**.*
- 🎁 **রেফারেল ইকোনমি** — নতুন ইউজার রেফার করলে **+৫ টোকেন** (২ রেফারেল = আরও ১টি তৈরি)।  
  *Referral Economy — each new user referred gives **+5 tokens** (2 referrals = 1 extra creation).*
- 👑 **অ্যাডমিন প্যানেল** — সব ইউজারকে ব্রডকাস্ট মেসেজ, লাইভ স্ট্যাটস এবং মেনু কন্ট্রোল।  
  *Admin Panel — Broadcast to all users, live bot statistics, and menu navigation.*
- 💾 **JSON পার্সিস্টেন্স** — `users.json` ফাইলে টোকেন, রেফারেল ও ফ্রি-ট্রায়াল ডেটা সেভ থাকে।  
  *JSON persistence — `users.json` stores token, referral, and trial data across restarts.*

---

## 02 🧠 বট কীভাবে কাজ করে / How the Bot Works

### 🔹 ইউজার ফ্লো — `/start` থেকে রসিদ পর্যন্ত / User Journey

~~~text
User sends /start
      │
      ▼
[ ডিসক্লেইমার + মূল Reply Keyboard নিচে চলে আসে ]
  [ Disclaimer + Main Reply Keyboard appears at bottom ]
      │
      ▼
User taps 💳 bKash / 🟠 Nagad / 🚀 Rocket
      │
      ▼
[ বট চেক করে: এটি ইউজারের ১ম তৈরি কি না? ]
  [ Bot checks: Is this the user's 1st creation? ]
      │
      ├── YES ──► 🎉 ফ্রি ট্রায়াল প্রয়োগ (০ টোকেন কাটবে)
      │             [ Free trial applied (0 tokens deducted) ]
      │
      └── NO  ──► 💎 ১০ টোকেন প্রয়োজন
                    ├── টোকেন ≥ ১০ ──► ১০ টোকেন কাটবে
                    └── টোকেন < ১০ ──► ❌ অপর্যাপ্ত মেসেজ + রেফার লিংক
      │
      ▼
[ বট ১১ ডিজিটের ফোন নম্বর চায় (017XXXXXXXX) ]
  [ Bot asks for 11-digit phone number ]
      │
      ▼
[ বট টাকার পরিমাণ চায় (উদাহরণ: 1500) ]
  [ Bot asks for amount (e.g. 1500) ]
      │
      ▼
[ যদি Rocket হয় → বট রিসিভার নম্বরও চায় ]
  [ If Rocket → Bot also asks for Receiver number ]
      │
      ▼
[ Puppeteer HTML টেমপ্লেট রেন্ডার করে → PNG স্ক্রিনশট (3x scale) ]
  [ Puppeteer renders HTML template → Screenshot PNG (3x scale) ]
      │
      ▼
[ বট রসিদের ছবি + ট্রানজেকশন আইডি + মূল মেনু পাঠায় ]
  [ Bot sends receipt image + Transaction ID + Main Menu ]
~~~

---

### 🔹 রেফারেল ফ্লো / Referral Flow

~~~text
User A শেয়ার করে: https://t.me/<BotUsername>?start=ref_<UserA_ID>
      │
      ▼
User B লিংকে ক্লিক করে → Telegram পাঠায় /start ref_<UserA_ID>
      │
      ▼
[ বট চেক করে: User B কি একদম নতুন? ]
  [ Bot checks: Is User B brand new? ]
      │
      ├── YES ──► User A পায় +৫ টোকেন
      │           User B লিংকড হয় User A-এর সাথে (referredBy)
      │
      └── NO  ──► উপেক্ষা করা হয় (অপব্যবহার রোধ)
      │
      ▼
[ User A সাথে সাথে বাংলায় নোটিফিকেশন পায় নতুন রেফারেলের ]
~~~

---

## 03 💎 টোকেন ও রেফারেল সিস্টেম / Token & Referral System

| নিয়ম / Rule | মান / Value | বিবরণ / Description |
|---|---:|---|
| 🆓 **প্রথম তৈরি / First Creation** | **ফ্রি / Free** | প্রতিটি ইউজারের প্রথম রসিদ তৈরি সম্পূর্ণ ফ্রি |
| 💳 **তৈরির খরচ / Creation Cost** | **১০ টোকেন / 10 Tokens** | রসিদ সফলভাবে তৈরি হলেই কেবল কাটা হয় |
| 🎁 **রেফারেল বোনাস / Referral Bonus** | **+৫ টোকেন / +5 Tokens** | নতুন ইউজার রেফার লিংকে যোগ দিলেই সাথে সাথে যোগ হয় |
| 🎯 **প্রয়োজনীয় রেফারেল / Referrals Needed** | **২ জন / 2 Referrals** | ২ × ৫ = ১০ টোকেন = আরও ১টি তৈরি |

> 💡 **গুরুত্বপূর্ণ / Important:**  
> **বাংলা:** টোকেন শুধুমাত্র `finalizeReceipt()`-এ কাটা হয় — অর্থাৎ ইউজার ভুল ফোন নম্বর দিলে বা মাঝপথে বাতিল করলে কোনো টোকেন নষ্ট হবে না।  
> **English:** Tokens are only deducted at `finalizeReceipt()` — if the user enters an invalid phone number or cancels midway, no tokens are lost.

---

## 04 🎛️ মেনু সিস্টেম / Menu System

### 📱 মূল Reply Keyboard (বাটনের নাম ইংরেজিতে / English labels, opens from typing area)

| সারি / Row | বাটন ১ / Button 1 | বাটন ২ / Button 2 |
|:---:|---|---|
| **1** | 💳 bKash | 🟠 Nagad |
| **2** | 🚀 Rocket | 👤 My Profile |
| **3** | 💰 My Balance | 🎁 Refer & Earn |
| **4** | 👑 Admin Panel *(শুধু অ্যাডমিন / admin only)* | |

---

### 👑 অ্যাডমিন Reply Keyboard (শুধু `ADMIN_ID`-এর জন্য দৃশ্যমান)

| সারি / Row | বাটন / Button | কাজ / Action |
|:---:|---|---|
| **1** | 📢 All User Notifications | যত ইউজার বটে `/start` দিয়েছে সবাইকে মেসেজ ব্রডকাস্ট |
| **2** | 📥 Bot Statistics | মোট ইউজার, ফ্রি ট্রায়াল, টোকেন, রেফারেল স্ট্যাটস |
| **3** | 🔙 Back to Main Menu | মূল মেনুতে ফিরে যান |

---

### 🗣️ ভাষার নীতি / Language Philosophy

- **মেনু বাটন / Menu Buttons** → **ইংরেজি / English** (ইমোজি স্টিকার সহ)
- **বটের উত্তর / Bot Replies** → **বাংলা / Bengali** (পরিষ্কার, প্রফেশনাল ও বন্ধুত্বপূর্ণ)
- **রসিদের ছবি / Receipt Images** → নেটিভ বাংলা ফন্ট (bKash/Nagad/Rocket — পিক্সেল-পারফেক্ট)

---

## 05 🖼️ রসিদ রেন্ডারিং ইঞ্জিন / Receipt Rendering Engine

Puppeteer একটি হেডলেস Chromium চালু করে এবং `deviceScaleFactor: 3` দিয়ে HTML টেমপ্লেট রেন্ডার করে অত্যন্ত ক্রিস্প ইমেজ তৈরি করে।

Puppeteer launches a headless Chromium instance and renders HTML templates with `deviceScaleFactor: 3` for ultra-crisp images.

### 🎨 টেমপ্লেট ফিচার / Template Features

| গেটওয়ে / Gateway | প্রাইমারি কালার / Primary Color | লেআউট স্টাইল / Layout Style |
|---|---|---|
| 💳 **bKash** | `#e2136e` (Magenta) + `#009639` (Green) | গ্রিড রসিদ + রিওয়ার্ড সেকশন + বটম বার |
| 🟠 **Nagad** | `#ee1c25` (Red) + `#ff9900` (Orange) | সার্কুলার চেক আইকন + লিস্ট রো + রাউন্ডেড হোম বাটন |
| 🚀 **Rocket** | `#8a2be2` (Purple) | কার্ড লেআউট + ট্রানজেকশন ইনফো + SAVE/SHARE বাটন |

### 🖋️ ফন্ট ইঞ্জিন / Font Engine

~~~css
@import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap');
body { font-family: 'Hind Siliguri', sans-serif; width: 400px; }
~~~

- `setContent()`-এর পরে বট `1500ms` অপেক্ষা করে যাতে Google Fonts সম্পূর্ণ লোড হয়।  
  *The bot waits `1500ms` after `setContent()` so Google Fonts fully load.*
- ভিউপোর্ট `400 × 850`, `deviceScaleFactor: 3` → চূড়ান্ত ইমেজ প্রায় `1200px` চওড়া।  
  *Viewport is `400 × 850`, `deviceScaleFactor: 3` → final image ~`1200px` wide.*

---

## 06 🏗️ প্রযুক্তি ও আর্কিটেকচার / Tech Stack & Architecture

| স্তর / Layer | প্রযুক্তি / Technology |
|---|---|
| 🟢 **রানটাইম / Runtime** | Node.js ≥ 18 |
| 🤖 **বট ফ্রেমওয়ার্ক / Bot Framework** | `node-telegram-bot-api` (Long Polling) |
| 🕷️ **রেন্ডারার / Renderer** | `puppeteer` (Headless Chromium) |
| 🔐 **কনফিগ / Config** | `dotenv` |
| 🎲 **ইউটিলিটি / Utilities** | `crypto` (TxID জেনারেটর), `fs` (JSON সেভ) |
| 💾 **স্টোরেজ / Storage** | `users.json` (লোকাল JSON) |

---

## 07 📂 ফাইল স্ট্রাকচার / Project File Structure

~~~bash
FXA-DARK-RECEIPT-BOT/
│
├── index.js          # সম্পূর্ণ বট লজিক (সিঙ্গেল ফাইল)
├── package.json      # ডিপেন্ডেন্সি ও স্টার্ট স্ক্রিপ্ট
├── .env              # BOT_TOKEN ও ADMIN_ID (কখনো পাবলিক করবেন না)
├── users.json        # অটো-তৈরি ইউজার ডেটাবেস (টোকেন, রেফারেল)
└── README.md         # এই ডকুমেন্টেশন
~~~

> ⚠️ **কখনো `.env` বা `users.json` GitHub-এ কমিট করবেন না।** `.gitignore`-এ যোগ করুন।  
> *Never commit `.env` or `users.json` to GitHub. Add them to `.gitignore`.*

---

## 08 ⚙️ এনভায়রনমেন্ট ভেরিয়েবল / Environment Variables

প্রজেক্টের রুটে `.env` ফাইল তৈরি করুন:

Create a `.env` file in the project root:

~~~env
BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrSTUvwxYZ
ADMIN_ID=8370261764
~~~

| কী / Key | প্রয়োজন / Required | বিবরণ / Description |
|---|:---:|---|
| `BOT_TOKEN` | ✅ হ্যাঁ / Yes | **@BotFather** থেকে নেওয়া টেলিগ্রাম বট টোকেন |
| `ADMIN_ID` | ✅ হ্যাঁ / Yes | আপনার নিউমেরিক টেলিগ্রাম আইডি (একাধিক হলে কমা দিয়ে: `111,222`) |

> 💡 আপনার নিউমেরিক আইডি পেতে টেলিগ্রামে **@userinfobot**-এ `/start` পাঠান।  
> *Get your numeric ID from **@userinfobot** on Telegram.*

---

## 09 🚀 ইনস্টলেশন ও সেটআপ / Step-by-Step Installation

### 🔹 ধাপ ১ — বট তৈরি করুন / Step 1 — Create Your Bot

1. টেলিগ্রামে যান → **@BotFather** সার্চ করুন  
   *Open Telegram → search **@BotFather***
2. `/newbot` পাঠান  
   *Send `/newbot`*
3. একটি নাম দিন (যেমন: `FXA DARK Receipt Bot`)  
   *Give a display name*
4. `bot` দিয়ে শেষ হওয়া একটি ইউজারনেম দিন (যেমন: `FXADarkReceiptBot`)  
   *Give a username ending in `bot`*
5. **BOT_TOKEN** কপি করে রাখুন  
   *Copy the **BOT_TOKEN***

### 🔹 ধাপ ২ — ক্লোন ও ইনস্টল / Step 2 — Clone & Install

~~~bash
# রিপোজিটরি ক্লোন করুন / Clone your repository
git clone https://github.com/your-username/your-repo.git
cd your-repo

# ডিপেন্ডেন্সি ইনস্টল করুন / Install dependencies
npm install
~~~

> ⚠️ **Puppeteer** স্বয়ংক্রিয়ভাবে Chromium (~170MB) ডাউনলোড করে। লিনাক্স সার্ভারে কিছু সিস্টেম লাইব্রেরি লাগবে:  
> *Puppeteer downloads Chromium (~170MB). On Linux servers, install required libraries:*
~~~bash
sudo apt-get update && sudo apt-get install -y \
  ca-certificates fonts-liberation libatk-bridge2.0-0 libatk1.0-0 \
  libcups2 libdrm2 libgbm1 libgtk-3-0 libnss3 libxcomposite1 \
  libxdamage1 libxfixes3 libxrandr2 libxss1 libasound2
~~~

### 🔹 ধাপ ৩ — `.env` কনফিগার করুন / Step 3 — Configure `.env`

~~~bash
cp .env.example .env
nano .env
~~~

`BOT_TOKEN` ও `ADMIN_ID` বসিয়ে সেভ করুন।

### 🔹 ধাপ ৪ — বট চালু করুন / Step 4 — Start the Bot

~~~bash
npm start
# অথবা / or
node index.js
~~~

সফল হলে টার্মিনালে দেখবেন:

~~~text
[boot] FXA DARK Receipt Bot online. English menu + Bengali messages + Admin Broadcast active.
~~~

### 🔹 ধাপ ৫ — টেলিগ্রামে টেস্ট করুন / Step 5 — Test on Telegram

1. আপনার বট খুলুন → `/start` পাঠান  
   *Open your bot → send `/start`*
2. নিচে ইংরেজি Reply Keyboard আসবে  
   *The English Reply Keyboard appears at the bottom*
3. **💳 bKash** চাপুন → `01712345678` লিখুন → `1500` লিখুন → রসিদের ছবি আসবে  
   *Tap **💳 bKash** → enter `01712345678` → enter `1500` → receive receipt image*
4. **👤 My Profile** চাপুন → টোকেন ব্যালেন্স ও রেফারেল তথ্য দেখুন  
   *Tap **👤 My Profile** → see token balance & referral info*
5. অ্যাডমিন হিসেবে **👑 Admin Panel** → **📥 Bot Statistics** দেখুন  
   *As admin → tap **👑 Admin Panel** → explore **📥 Bot Statistics***

---

## 10 🌐 ডিপ্লয়মেন্ট / Deployment

### ☁️ অপশন এ — Render (Background Worker সুপারিশকৃত)

> যেহেতু এই বট **long polling** ব্যবহার করে (কোনো HTTP সার্ভার নেই), Render-এ **Background Worker** হিসেবে ডিপ্লয় করুন যাতে পোর্ট-বাইন্ডিং সমস্যা না হয়।

1. কোড GitHub-এ পুশ করুন  
   *Push code to GitHub*
2. Render Dashboard → **New +** → **Background Worker**
3. রিপো কানেক্ট করুন  
   *Connect your repo*
4. **Build Command:** `npm install`
5. **Start Command:** `npm start`
6. **Environment Variables:** `BOT_TOKEN` এবং `ADMIN_ID` যোগ করুন  
   *Add `BOT_TOKEN` and `ADMIN_ID`*
7. **Instance Type:** Starter / Free *(ফ্রি ওয়ার্কার নিষ্ক্রিয় থাকলে ঘুমিয়ে পড়ে)*

> 💡 **Persistence on Render:** `users.json` এফেমেরাল ডিস্কে থাকে। রিডিপ্লয়ের পর ডেটা ধরে রাখতে Persistent Disk নিন অথবা PostgreSQL/Redis-এ মাইগ্রেট করুন।

---

### 🖥️ অপশন বি — VPS (Ubuntu / Debian)

~~~bash
# Node 18+ ও ডিপেন্ডেন্সি ইনস্টল
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# ব্যাকগ্রাউন্ডে চালানোর জন্য PM2
sudo npm install -g pm2

# বট চালু করুন
cd /path/to/bot
pm2 start index.js --name "fxa-receipt-bot"
pm2 save
pm2 startup
~~~

---

### 📱 অপশন সি — Termux (Android)

~~~bash
pkg update && pkg upgrade
pkg install nodejs git
git clone https://github.com/your-username/your-repo.git
cd your-repo
npm install
nano .env        # BOT_TOKEN ও ADMIN_ID বসান
node index.js
~~~

> ⚠️ Termux-এ Puppeteer-এর জন্য অতিরিক্ত সেটআপ লাগতে পারে (`pkg install chromium`) অথবা `executablePath` দিয়ে Termux-এর Chromium দেখাতে হবে।

---

## 11 👑 অ্যাডমিন গাইড / Admin Panel & Broadcast Guide

### 🔹 অ্যাডমিন প্যানেল খোলা / Opening the Admin Panel

1. `/admin` পাঠান **অথবা** মূল মেনু থেকে **👑 Admin Panel** চাপুন  
   *Send `/admin` **or** tap **👑 Admin Panel** from main menu*
2. অ্যাডমিন কীবোর্ড আসবে:

~~~text
📢 All User Notifications
📥 Bot Statistics
🔙 Back to Main Menu
~~~

### 🔹 সব ইউজারকে নোটিফিকেশন পাঠানো / Sending an All-User Notification

1. **📢 All User Notifications** চাপুন  
   *Tap **📢 All User Notifications***
2. বট বাংলায় জিজ্ঞেস করবে: *"✍️ আপনি সব ইউজারকে কী মেসেজ পাঠাতে চান? নিচে লিখুন:"*  
   *Bot asks in Bengali: "What message do you want to send to all users? Type below:"*
3. যে মেসেজটি পাঠাতে চান সেটি লিখুন  
   *Type the message you want to broadcast*
4. বট `users.json`-এর প্রতিটি ইউজার আইডিতে `50ms` বিরতি দিয়ে মেসেজ পাঠাবে  
   *Bot iterates every user ID in `users.json` with a `50ms` delay*
5. বট নিশ্চিত করবে: `✅ ব্রডকাস্ট সম্পন্ন — পাঠানো হয়েছে: X, ব্যর্থ: Y`  
   *Bot confirms: `✅ Broadcast complete — Sent: X, Failed: Y`*

> 💡 **রেট লিমিট সুরক্ষা / Rate limit safety:** `50ms` বিরতি টেলিগ্রামের অ্যান্টি-ফ্লাড লিমিট প্রতিরোধ করে। হাজার হাজার ইউজার থাকলে `100ms` করুন।  
> *The `50ms` delay prevents Telegram's anti-flood limits. For thousands of users, increase to `100ms`.*

### 🔹 বট পরিসংখ্যান দেখা / Viewing Bot Statistics

**📥 Bot Statistics** চাপলে দেখা যাবে:

- 👥 **মোট ইউজার / Total Users:** `users.json`-এ ইউনিক ইউজার সংখ্যা
- 🎁 **ফ্রি ট্রায়াল ব্যবহৃত / Free Trials Used:** যারা ফ্রি ট্রায়াল ব্যবহার করেছে
- 💎 **মোট টোকেন / Total Tokens in Circulation:** সব ইউজারের টোকেনের যোগফল
- 🤝 **মোট রেফারেল / Total Referrals:** সব রেফারেলের যোগফল

---

## 12 🐛 সমস্যা ও সমাধান / Troubleshooting & FAQ

| সমস্যা / Problem | কারণ / Cause | সমাধান / Fix |
|---|---|---|
| `BOT_TOKEN missing` | `.env` কনফিগার হয়নি | `.env` বা Render env vars-এ `BOT_TOKEN` দিন |
| `Admin access required` | `ADMIN_ID` সেট নেই | `ADMIN_ID`-তে আপনার নিউমেরিক আইডি দিন |
| `Admin Panel` বাটন নেই | `ADMIN_ID` খালি | অন্তত একটি আইডি দিন |
| Puppeteer চালু হয় না | Chrome লাইব্রেরি নেই | উপরের Step 2-এর সিস্টেম লাইব্রেরি ইনস্টল করুন |
| রসিদ ছবি সাদা/ফাঁকা | Google Fonts লোড হয়নি | `generateImage()`-এ `setTimeout(1500)` বাড়িয়ে `2500` করুন |
| ব্রডকাস্টে `chat not found` | ইউজার বট ব্লক করেছে | স্বাভাবিক — failed কাউন্ট বাড়বে |
| রিডিপ্লয়ের পর `users.json` হারায় | এফেমেরাল ডিস্ক | Persistent Disk নিন বা DB-তে মাইগ্রেট করুন |
| Render-এ বট বন্ধ হয়ে যায় | ফ্রি ওয়ার্কার ঘুমিয়ে পড়ে | পেইড ইনস্ট্যান্স / VPS / keep-alive ping |

---

## 13 🔒 নিরাপত্তা / Security & Best Practices

- ✅ **`.env` কখনো কমিট করবেন না** — `.gitignore`-এ যোগ করুন  
  *Never commit `.env` — add to `.gitignore`*
- ✅ **`BOT_TOKEN` কারো সাথে শেয়ার করবেন না** — লিক হলে সাথে সাথে BotFather থেকে রিভোক করুন  
  *Never share `BOT_TOKEN` — revoke via BotFather if leaked*
- ✅ **শক্তিশালী `ADMIN_ID` ব্যবহার করুন** — শুধু আপনার আইডি থাকবে  
  *Use a strong `ADMIN_ID` — only your numeric ID*
- ✅ **সব ইনপুট ভ্যালিডেট করুন** — ফোন রেজেক্স `/^01\d{9}$/` ও নিউমেরিক পরিমাণ  
  *Validate all user inputs — phone regex and numeric amount*
- ✅ **ব্রডকাস্টে রেট লিমিট দিন** — `50ms` ডিলে অ্যাকাউন্ট সুরক্ষিত রাখে  
  *Rate limit broadcasts — `50ms` delay protects your account*
- ✅ **`users.json` ব্যাকআপ রাখুন** — VPS-এ চললে নিয়মিত কপি নিন  
  *Back up `users.json` regularly on VPS*
- ❌ **কোনো আর্থিক প্রতারণায় ব্যবহার করবেন না** — রসিদগুলো শুধু ডিজাইন ডেমোন스트্রেশনের জন্য  
  *Never use for financial fraud — receipts are for design demonstrations only*

---

<div align="center">

### ☠️ FXA DARK — RECEIPT & TOKEN BOT ☠️

**⚡ BUILT WITH NODE.JS • PUPPETEER • TELEGRAM API ⚡**

Made with ❤️ by **ASHIKUR FXA**

[![Telegram](https://img.shields.io/badge/Telegram-Official%20Channel-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/mafia_cyber_world)
[![Telegram](https://img.shields.io/badge/Telegram-Backup%20Channel-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/FXA_DARKBackup)

⭐ **যদি এই প্রজেক্টটি ভালো লাগে, GitHub-এ একটি Star দিন!** ⭐  
⭐ **If this project helped you, please give it a star on GitHub!** ⭐

</div>
