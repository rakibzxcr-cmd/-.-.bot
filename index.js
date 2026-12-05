require('dotenv').config();
const crypto   = require('crypto');
const https    = require('https');
const path     = require('path');
const express  = require('express');
const TelegramBot = require('node-telegram-bot-api');
const puppeteer   = require('puppeteer');

// ════════════════════════════════════════════════════════════
//  BOOT CONFIG
// ════════════════════════════════════════════════════════════
const TOKEN = process.env.BOT_TOKEN;
if (!TOKEN) { console.error('[boot] BOT_TOKEN missing.'); process.exit(1); }

const PORT = process.env.PORT || 3000;

// Auto-detect Railway public URL — set OSINT_WEBSITE_URL in Railway env
// if the auto-detect doesn't work for your project.
function resolvePublicUrl() {
  if (process.env.RAILWAY_PUBLIC_DOMAIN)  return 'https://' + process.env.RAILWAY_PUBLIC_DOMAIN;
  if (process.env.RAILWAY_STATIC_URL)     return 'https://' + process.env.RAILWAY_STATIC_URL;
  if (process.env.OSINT_WEBSITE_URL)      return process.env.OSINT_WEBSITE_URL;
  return `http://localhost:${PORT}`;
}
const PUBLIC_URL = resolvePublicUrl();

// ── Channel gate ─────────────────────────────────────────────
// Make the bot an Administrator in both channels.
const CHANNEL_1 = {
  username : '@mafia_cyber_world',
  url      : 'https://t.me/mafia_cyber_world',
  label    : '🌐 Official Channel',
};
const CHANNEL_2 = {
  username : '@FXA_DARKBackup',
  url      : 'https://t.me/FXA_DARKBackup',
  label    : '💾 Backup Channel',
};

// Apps link — change to your desired download/channel link
const APPS_LINK = process.env.APPS_LINK || 'https://t.me/mafia_cyber_world';

const bot = new TelegramBot(TOKEN, { polling: true });
const sessions = new Map();

// ════════════════════════════════════════════════════════════
//  HTTPS HELPER  (no extra deps, works on any Node version)
// ════════════════════════════════════════════════════════════
function httpGet(url, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'MAFIA-OSINT/2.0', ...headers } }, (res) => {
      let body = '';
      res.on('data', d => body += d);
      res.on('end', () => resolve({ status: res.statusCode, body }));
    });
    req.on('error', reject);
    req.setTimeout(10000, () => { req.destroy(); reject(new Error('Request timeout')); });
  });
}

// ════════════════════════════════════════════════════════════
//  CHANNEL MEMBERSHIP CHECK
// ════════════════════════════════════════════════════════════
async function isMember(userId) {
  const valid = ['member', 'administrator', 'creator'];
  try {
    const [r1, r2] = await Promise.all([
      bot.getChatMember(CHANNEL_1.username, userId),
      bot.getChatMember(CHANNEL_2.username, userId),
    ]);
    return valid.includes(r1.status) && valid.includes(r2.status);
  } catch (err) {
    console.error('[isMember]', err.message);
    return false;
  }
}

// ════════════════════════════════════════════════════════════
//  BOT MESSAGES
// ════════════════════════════════════════════════════════════
const MSG_WELCOME = `
🕷 ━━━━━━━━━━━━━━━━━━━━━━━━ 🕷
     ☠️ *MAFIA CYBER WORLD* ☠️
🕷 ━━━━━━━━━━━━━━━━━━━━━━━━ 🕷

💀 সিস্টেমে প্রবেশের চেষ্টা শনাক্ত হয়েছে\\.\\.\\.
⚡ পরিচয় যাচাই চলছে\\.\\.\\.

🔴 *ACCESS DENIED*
📌 প্রবেশ করতে নিচের ২টি চ্যানেলে জয়েন করুন:

➤ ${CHANNEL_1.label}
➤ ${CHANNEL_2.label}

✅ জয়েন করার পর *Verify* বাটনে চাপুন\\.

━━━━━━━━━━━━━━━━━━━━━━━━━━
⚠️ _অননুমোদিত প্রবেশ ট্র্যাক করা হচ্ছে_
⚡ _Powered by MAFIA CYBER WORLD_ ⚡
━━━━━━━━━━━━━━━━━━━━━━━━━━
`.trim();

const MSG_NOT_JOINED = `
☠️ *ACCESS DENIED* ☠️

❌ আপনি এখনো উভয় চ্যানেলে জয়েন করেননি\\!

📌 নিচের দুটি চ্যানেলে জয়েন করুন, তারপর আবার *Verify* করুন\\.

⚠️ _সব ধাপ সম্পন্ন না করলে বট ব্যবহার করা যাবে না।_
`.trim();

const MSG_VERIFIED = `
✅ *যাচাই সম্পন্ন\\!* ✅

🟢 *ACCESS GRANTED* — স্বাগতম\\.

💀 নিচ থেকে আপনার সেবা নির্বাচন করুন:
`.trim();

const MSG_ALLINFO = `
🔍 *ALL INFO PANEL*
━━━━━━━━━━━━━━━━━━━━

📲 *Apps Link* — আমাদের অ্যাপ ডাউনলোড করুন
🌐 *OSINT Website* — নম্বর, ইমেইল ও টেলিগ্রাম তদন্ত করুন

⚠️ _শুধুমাত্র অনুমোদিত ব্যবহারের জন্য।_
`.trim();

// ════════════════════════════════════════════════════════════
//  KEYBOARD BUILDERS
// ════════════════════════════════════════════════════════════
function startMenu() {
  return {
    parse_mode: 'MarkdownV2',
    reply_markup: {
      inline_keyboard: [
        [
          { text: CHANNEL_1.label, url: CHANNEL_1.url },
          { text: CHANNEL_2.label, url: CHANNEL_2.url },
        ],
        [{ text: '✅ Verify করুন', callback_data: 'verify' }],
      ],
    },
  };
}

function notJoinedMenu() {
  return {
    parse_mode: 'MarkdownV2',
    reply_markup: {
      inline_keyboard: [
        [
          { text: CHANNEL_1.label, url: CHANNEL_1.url },
          { text: CHANNEL_2.label, url: CHANNEL_2.url },
        ],
        [{ text: '🔄 আবার Verify করুন', callback_data: 'verify' }],
      ],
    },
  };
}

function mainMenu() {
  return {
    parse_mode: 'MarkdownV2',
    reply_markup: {
      inline_keyboard: [
        [{ text: '💳 বিকাশ (bKash)',   callback_data: 'gw:bkash'  }],
        [{ text: '🟠 নগদ (Nagad)',      callback_data: 'gw:nagad'  }],
        [{ text: '🚀 রকেট (Rocket)',    callback_data: 'gw:rocket' }],
        [{ text: '🔍 All Info',         callback_data: 'allinfo'   }],
      ],
    },
  };
}

function allInfoMenu() {
  return {
    parse_mode: 'MarkdownV2',
    reply_markup: {
      inline_keyboard: [
        [{ text: '📲 Apps',          url: APPS_LINK    }],
        [{ text: '🌐 OSINT Website', url: PUBLIC_URL   }],
        [{ text: '🔙 Back',          callback_data: 'back_main' }],
      ],
    },
  };
}

// ════════════════════════════════════════════════════════════
//  HELPERS
// ════════════════════════════════════════════════════════════
function genTxId(gateway) {
  const alnum = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
  const len   = gateway === 'rocket' ? 10 : 9;
  let   out   = '';
  const bytes = crypto.randomBytes(len);
  for (let i = 0; i < len; i++) out += alnum[bytes[i] % alnum.length];
  return out;
}

function getDateTime() {
  const d = new Date();
  d.setHours(d.getHours() + 6);
  const pad = n => String(n).padStart(2, '0');
  const hours = d.getHours();
  const ampm  = hours >= 12 ? 'pm' : 'am';
  const h12   = hours % 12 || 12;
  return {
    timeStr  : `${pad(h12)}:${pad(d.getMinutes())}${ampm}`,
    dateStr  : `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${String(d.getFullYear()).slice(2)}`,
    fullDate : `${pad(d.getDate())}-${d.toLocaleString('en-US', { month: 'short' }).toUpperCase()}-${String(d.getFullYear()).slice(2)}`,
  };
}

// ════════════════════════════════════════════════════════════
//  HTML RECEIPT TEMPLATES  (unchanged)
// ════════════════════════════════════════════════════════════
const baseCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Hind Siliguri', sans-serif; background: #fff; width: 400px; }
  .container { width: 100%; min-height: 800px; position: relative; }
`;

function htmlBkash(data) {
  return `
    <html><head><style>${baseCSS}
      .header-text { text-align: center; margin: 30px 0; font-weight: 600; font-size: 18px; }
      .header-text span.green { color: #009639; }
      .header-text span.magenta { color: #e2136e; }
      .check-circle { display: inline-block; width: 24px; height: 24px; border: 2px solid #009639; border-radius: 50%; color: #009639; text-align: center; line-height: 20px; margin-left: 10px; vertical-align: middle; font-weight: bold; }
      .number-row { display: flex; justify-content: center; align-items: center; margin-bottom: 30px; padding: 0 20px; gap: 15px; }
      .circle { width: 60px; height: 60px; background: #d8b4e2; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #7b3d8a; font-size: 30px; font-weight: 500; }
      .number-box h2 { font-size: 20px; color: #333; font-weight: 600; line-height: 1.2; }
      .number-box p { font-size: 16px; color: #888; }
      .call-btn { border: 1px solid #e2136e; color: #e2136e; padding: 5px 15px; border-radius: 5px; font-size: 14px; font-weight: 600; margin-left: auto; }
      .grid { border-top: 1px solid #eee; border-left: 1px solid #eee; margin: 0 20px; }
      .row { display: flex; border-bottom: 1px solid #eee; }
      .col { flex: 1; padding: 15px; border-right: 1px solid #eee; }
      .label { font-size: 14px; color: #666; margin-bottom: 5px; }
      .value { font-size: 18px; color: #333; font-weight: 600; }
      .amount { font-size: 20px; font-weight: 700; }
      .amount .currency { font-size: 16px; font-weight: 400; }
      .reward-section { text-align: center; margin-top: 30px; padding: 0 20px; }
      .reward-icon { width: 40px; height: 40px; background: #e2136e; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: white; font-size: 20px; margin-bottom: 10px; }
      .reward-text { color: #333; font-size: 16px; margin-bottom: 5px; }
      .reward-text b { font-size: 18px; }
      .reward-link { color: #e2136e; font-size: 14px; }
      .bottom { background: #e2136e; color: white; padding: 15px 20px; position: absolute; bottom: 0; width: 100%; display: flex; justify-content: space-between; align-items: center; font-size: 18px; font-weight: 600; }
    </style></head><body>
      <div class="container">
        <div class="header-text">আপনার <span class="magenta">সেন্ড মানি</span> <span class="green">সফল হয়েছে</span><div class="check-circle">✓</div></div>
        <div class="number-row"><div class="circle">0</div><div class="number-box"><h2>${data.receiver}</h2><p>${data.receiver}</p></div><div class="call-btn">☎ কল</div></div>
        <div class="grid">
          <div class="row"><div class="col"><div class="label">সময়</div><div class="value">${data.timeStr} ${data.dateStr}</div></div><div class="col"><div class="label">ট্রানজেকশন আইডি</div><div class="value" style="font-size:15px">${data.txid} <span style="color:#e2136e;font-size:18px">⧉</span></div></div></div>
          <div class="row"><div class="col"><div class="label">সর্বমোট</div><div class="value amount"><span class="currency">৳</span>${data.amount}.00</div><div style="font-size:12px;color:#aaa;">৳${Number(data.amount)+5} &nbsp; + ৳5</div></div><div class="col"><div class="label">নতুন ব্যালেন্স</div><div class="value">******** <span style="color:#e2136e;font-size:18px">👁</span></div></div></div>
          <div class="row"><div class="col" style="flex:100%"><div class="label" style="margin:0">রেফারেন্স</div></div></div>
        </div>
        <div class="reward-section"><div class="reward-icon">★</div><div class="reward-text">আপনি অর্জন করছেন<br><b>বিকাশ রিওয়ার্ড পয়েন্ট</b></div><div class="reward-link">পয়েন্ট ব্যবহার করতে <u>বিকাশ রিওয়ার্ডস</u> চেক করুন!</div></div>
        <div class="bottom">হোম-এ ফিরে যাই <span>&rarr;</span></div>
      </div>
    </body></html>`;
}

function htmlNagad(data) {
  return `
    <html><head><style>${baseCSS}
      .container { padding: 40px 20px; }
      .top-icon { width: 80px; height: 80px; border: 4px solid #ff9900; border-radius: 50%; margin: 0 auto 20px auto; display: flex; align-items: center; justify-content: center; }
      .top-icon .check { color: #ee1c25; font-size: 40px; font-weight: bold; transform: rotate(45deg); }
      .title { color: #ee1c25; font-size: 22px; font-weight: 700; text-align: center; margin-bottom: 5px; }
      .num { text-align: center; font-size: 18px; color: #333; margin-bottom: 40px; }
      .list { display: flex; justify-content: space-between; padding: 12px 0; font-size: 16px; }
      .list .lbl { color: #ee1c25; font-weight: 500; }
      .list .val { color: #333; font-weight: 600; }
      .divider { border-top: 1px solid #eee; margin: 20px 0; }
      .buttons { display: flex; justify-content: space-around; padding: 10px 0; }
      .btn-icon { color: #ee1c25; font-size: 16px; font-weight: 500; display: flex; align-items: center; gap: 8px; }
      .home-btn { background: #ee1c25; color: white; text-align: center; padding: 15px; border-radius: 30px; margin-top: 40px; font-weight: 600; font-size: 16px; }
    </style></head><body>
      <div class="container">
        <div class="top-icon"><span class="check">✓</span></div>
        <div class="title">সেন্ড মানি সফল</div><div class="num">${data.receiver}</div>
        <div class="list"><span class="lbl">ট্রানজেকশন আইডি</span><span class="val">${data.txid}</span></div>
        <div class="list"><span class="lbl">পরিমাণ</span><span class="val">${data.amount}.00 টাকা</span></div>
        <div class="list"><span class="lbl">খরচ</span><span class="val">0.00 টাকা</span></div>
        <div class="list"><span class="lbl">সর্বমোট</span><span class="val">${data.amount}.00 টাকা</span></div>
        <div class="list"><span class="lbl">সময়</span><span class="val">${data.dateStr} ${data.timeStr}</span></div>
        <div class="divider"></div>
        <div class="buttons"><div class="btn-icon">📞 কল</div><div class="btn-icon">✉️ মেসেজ</div></div>
        <div class="home-btn">হোম এ ফিরে যান</div>
      </div>
    </body></html>`;
}

function htmlRocket(data) {
  return `
    <html><head><style>${baseCSS}
      .header { background: #8a2be2; color: white; padding: 20px; font-size: 20px; font-weight: 500; display: flex; align-items: center; gap: 15px; }
      .card { margin: 20px; padding: 30px 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); border: 1px solid #eee; }
      .title { text-align: center; font-size: 20px; color: #333; font-weight: 500; margin-bottom: 30px; }
      .section-title { font-weight: 600; font-size: 18px; color: #333; margin: 20px 0 15px 0; }
      .row { display: flex; justify-content: space-between; margin-bottom: 15px; font-size: 16px; }
      .row span:first-child { color: #555; }
      .row span:last-child { font-weight: 500; color: #222; }
      .divider { border-top: 1px solid #ddd; margin: 20px 0; }
      .footer { text-align: center; color: #888; font-size: 13px; margin: 30px 0; }
      .buttons { display: flex; gap: 15px; margin-top: 20px; }
      .btn { flex: 1; background: #8a2be2; color: white; text-align: center; padding: 12px; border-radius: 25px; font-weight: 600; font-size: 16px; }
    </style></head><body>
      <div class="header"><span>&larr;</span> Receipt</div>
      <div class="card">
        <div style="text-align:center;margin-bottom:10px;color:#8a2be2;font-size:24px;font-weight:bold;">ROCKET</div>
        <div class="title">Send Money</div>
        <div class="section-title">Transaction Information:</div>
        <div class="row"><span>Transaction ID</span><span>${data.txid}</span></div>
        <div class="row"><span>Transaction Date</span><span>${data.fullDate} ${data.timeStr}</span></div>
        <div class="row"><span>Transaction Amount</span><span>${data.amount}.00</span></div>
        <div class="row"><span>Fee Amount</span><span>0.00</span></div>
        <div class="section-title">Other Information:</div>
        <div class="row"><span>Sender A/C No.</span><span>${data.sender}</span></div>
        <div class="row"><span>Receiver A/C No.</span><span>${data.receiver}</span></div>
        <div class="row"><span>Reference</span><span>NA</span></div>
        <div class="footer">This receipt generated electronically.</div>
        <div class="divider"></div>
        <div class="buttons"><div class="btn">SAVE</div><div class="btn">SHARE</div></div>
      </div>
    </body></html>`;
}

// ════════════════════════════════════════════════════════════
//  PUPPETEER
// ════════════════════════════════════════════════════════════
let browser;
async function initBrowser() {
  browser = await puppeteer.launch({
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    headless: 'new',
  });
}
initBrowser();

async function generateImage(gateway, data) {
  const page = await browser.newPage();
  await page.setViewport({ width: 400, height: 850, deviceScaleFactor: 3 });
  let html = '';
  if      (gateway === 'bkash')  html = htmlBkash(data);
  else if (gateway === 'nagad')  html = htmlNagad(data);
  else if (gateway === 'rocket') html = htmlRocket(data);
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1500));
  const buffer = await page.screenshot({ fullPage: true });
  await page.close();
  return buffer;
}

// ════════════════════════════════════════════════════════════
//  RECEIPT FINALIZATION
// ════════════════════════════════════════════════════════════
async function finalizeReceipt(chatId, session) {
  await bot.sendMessage(chatId, '⏳ আপনার রসিদ তৈরি হচ্ছে...');
  const now = getDateTime();
  session.txid = genTxId(session.gateway);
  const data = {
    sender  : session.number,
    receiver: session.gateway === 'rocket' ? session.receiver : session.number,
    amount  : session.amount,
    txid    : session.txid,
    ...now,
  };
  try {
    const buf = await generateImage(session.gateway, data);
    await bot.sendPhoto(chatId, buf, {
      caption: `✅ রসিদ সফলভাবে তৈরি হয়েছে।\nট্রানজেকশন আইডি: ${session.txid}`,
    });
  } catch (err) {
    console.error('[render]', err);
    await bot.sendMessage(chatId, '❌ রসিদ তৈরি করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
  }
  sessions.delete(chatId);
}

// ════════════════════════════════════════════════════════════
//  OSINT — BD PHONE OPERATOR MAP
// ════════════════════════════════════════════════════════════
const BD_OPS = {
  '011':'Teletalk','013':'Grameenphone','014':'Banglalink',
  '015':'Teletalk','016':'Airtel / Robi','017':'Grameenphone',
  '018':'Robi','019':'Banglalink',
};

function phoneOsint(raw) {
  let n = raw.replace(/\D/g, '');
  if (n.startsWith('880')) n = '0' + n.slice(3);
  const prefix = n.substring(0, 3);
  const operator = BD_OPS[prefix] || null;
  const intl = n.startsWith('0') ? '+880' + n.slice(1) : '+' + n;
  const isBD = n.startsWith('0') && n.length === 11;
  return {
    raw, normalized: n, intl,
    country: isBD ? 'Bangladesh' : 'Unknown',
    country_flag: isBD ? '🇧🇩' : '🌐',
    country_code: isBD ? '+880' : 'N/A',
    operator: operator || 'Unknown',
    type: 'Mobile',
    valid: isBD && !!operator,
    mcc: isBD ? '470' : 'N/A',
  };
}

// ════════════════════════════════════════════════════════════
//  EXPRESS WEB SERVER + API ROUTES
// ════════════════════════════════════════════════════════════
const app = express();

// CORS so the website can call /api from any origin during dev
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

// Serve the OSINT website at root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'osint-website.html'));
});

// ── /api/phone ───────────────────────────────────────────────
app.get('/api/phone', (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) return res.json({ error: 'Phone number required' });
  try {
    const info = phoneOsint(q);
    res.json(info);
  } catch (e) {
    res.json({ error: e.message });
  }
});

// ── /api/telegram ────────────────────────────────────────────
// Uses the bot token to fetch public profile data.
// Phone number is NOT returned by Telegram Bot API (MTProto/Telethon needed).
app.get('/api/telegram', async (req, res) => {
  const username = (req.query.q || '').trim().replace(/^@/, '');
  if (!username) return res.json({ error: 'Username required' });
  try {
    const chat = await bot.getChat('@' + username);
    return res.json({
      found       : true,
      id          : chat.id,
      first_name  : chat.first_name  || '',
      last_name   : chat.last_name   || '',
      username    : chat.username    || username,
      type        : chat.type        || 'private',
      bio         : chat.bio         || chat.description || '',
      member_count: chat.member_count || null,
    });
  } catch (err) {
    // If not found or private, still return the t.me link
    return res.json({ found: false, username, error: err.message });
  }
});

// ── /api/email ───────────────────────────────────────────────
// HIBP check runs server-side — no CORS issues, no key in browser.
// Set HIBP_API_KEY in Railway Environment Variables.
app.get('/api/email', async (req, res) => {
  const email = (req.query.q || '').trim();
  if (!email || !email.includes('@')) return res.json({ error: 'Valid email required' });

  const apiKey = process.env.HIBP_API_KEY;
  if (!apiKey) {
    return res.json({ error: 'HIBP_API_KEY not set in Railway environment variables.' });
  }

  const headers = { 'hibp-api-key': apiKey, 'User-Agent': 'MAFIA-OSINT/2.0' };
  const encoded = encodeURIComponent(email);

  try {
    // Breaches
    let breaches = [];
    const br = await httpGet(
      `https://haveibeenpwned.com/api/v3/breachedaccount/${encoded}?truncateResponse=false`,
      headers
    );
    if (br.status === 200)  breaches = JSON.parse(br.body);
    if (br.status === 401)  return res.json({ error: 'Invalid HIBP API key' });
    if (br.status === 429)  return res.json({ error: 'HIBP rate limited — try later' });

    // Pastes
    let pastes = [];
    try {
      const pr = await httpGet(
        `https://haveibeenpwned.com/api/v3/pasteaccount/${encoded}`,
        headers
      );
      if (pr.status === 200) pastes = JSON.parse(pr.body);
    } catch (_) {}

    return res.json({
      found   : breaches.length > 0 || pastes.length > 0,
      breaches,
      pastes,
    });
  } catch (err) {
    return res.json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`[web] OSINT site → ${PUBLIC_URL}`);
});

// ════════════════════════════════════════════════════════════
//  BOT HANDLERS
// ════════════════════════════════════════════════════════════

bot.onText(/^\/start$/, async (msg) => {
  const chatId = msg.chat.id;
  sessions.delete(chatId);
  await bot.sendMessage(chatId, MSG_WELCOME, startMenu());
});

bot.on('callback_query', async (q) => {
  const chatId = q.message.chat.id;
  const data   = q.data || '';

  if (data === 'verify') {
    await bot.answerCallbackQuery(q.id, { text: '🔍 চেক করছি...' });
    const ok = await isMember(q.from.id);
    if (!ok) {
      await bot.sendMessage(chatId, MSG_NOT_JOINED, notJoinedMenu());
    } else {
      sessions.set(chatId, { step: 'choose_gateway' });
      await bot.sendMessage(chatId, MSG_VERIFIED, mainMenu());
    }
    return;
  }

  if (data === 'allinfo') {
    await bot.answerCallbackQuery(q.id);
    await bot.sendMessage(chatId, MSG_ALLINFO, allInfoMenu());
    return;
  }

  if (data === 'back_main') {
    await bot.answerCallbackQuery(q.id);
    await bot.sendMessage(chatId, MSG_VERIFIED, mainMenu());
    return;
  }

  if (data.startsWith('gw:')) {
    const gateway = data.slice(3);
    sessions.set(chatId, { step: 'await_number', gateway });
    await bot.answerCallbackQuery(q.id);
    const gwName = gateway === 'bkash' ? 'বিকাশ' : gateway === 'nagad' ? 'নগদ' : 'রকেট';
    await bot.sendMessage(
      chatId,
      `আপনি *${gwName}* নির্বাচন করেছেন।\n\nঅনুগ্রহ করে নম্বর দিন (উদাহরণ: 01712345678):`,
      { parse_mode: 'Markdown' }
    );
  }
});

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const text   = (msg.text || '').trim();
  if (text.startsWith('/')) return;

  const session = sessions.get(chatId);
  if (!session) return;

  if (session.step === 'await_number') {
    if (!/^01\d{9}$/.test(text))
      return bot.sendMessage(chatId, '❌ ভুল নম্বর। ১১ ডিজিটের নম্বর দিন (উদাহরণ: 01712345678)।');
    session.number = text;
    session.step   = 'await_amount';
    sessions.set(chatId, session);
    return bot.sendMessage(chatId, 'টাকার পরিমাণ লিখুন (উদাহরণ: 1500):');
  }

  if (session.step === 'await_amount') {
    const amount = Number(text.replace(/,/g, ''));
    if (!Number.isFinite(amount) || amount <= 0)
      return bot.sendMessage(chatId, '❌ ভুল পরিমাণ। সংখ্যা দিন (উদাহরণ: 500)।');
    session.amount = amount;
    if (session.gateway === 'rocket') {
      session.step = 'await_receiver';
      sessions.set(chatId, session);
      return bot.sendMessage(chatId, '✅ ঠিক আছে! এখন রিসিভার নম্বর দিন:');
    } else {
      session.step = 'done';
      sessions.set(chatId, session);
      return finalizeReceipt(chatId, session);
    }
  }

  if (session.step === 'await_receiver') {
    if (!/^01\d{9}$/.test(text))
      return bot.sendMessage(chatId, '❌ ভুল রিসিভার নম্বর। ১১ ডিজিটের নম্বর দিন।');
    session.receiver = text;
    session.step     = 'done';
    sessions.set(chatId, session);
    return finalizeReceipt(chatId, session);
  }
});

bot.on('polling_error', e => console.error('[polling]', e.message));

console.log(`[boot] ☠️  MAFIA CYBER WORLD — online. OSINT site: ${PUBLIC_URL}`);
