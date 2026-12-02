require('dotenv').config();
const crypto     = require('crypto');
const TelegramBot = require('node-telegram-bot-api');
const puppeteer  = require('puppeteer');

// ================================================================
//   CYBER FXA RECEIPT BOT — v2.1
//   Dual Channel Gate + Facebook Follow + Verify System
//   Author  : @cyber_fxa
//   Purpose : Educational Only
// ================================================================

const TOKEN = process.env.BOT_TOKEN;

// ── CHANNEL CONFIG ──────────────────────────────────────────────
const OFFICIAL_CHANNEL_ID       = process.env.OFFICIAL_CHANNEL_ID   || '@mafia_cyber_world';
const BACKUP_CHANNEL_ID         = process.env.BACKUP_CHANNEL_ID     || '@FXA_DARKBackup';
const OFFICIAL_CHANNEL_LINK     = 'https://t.me/mafia_cyber_world';
const BACKUP_CHANNEL_LINK       = 'https://t.me/FXA_DARKBackup';
const FACEBOOK_LINK             = 'https://www.facebook.com/profile.php?id=61596403274813';
const BOT_USERNAME              = '@cyber_fxa';

if (!TOKEN) {
  console.error('[boot] BOT_TOKEN missing — .env ফাইল চেক করুন।');
  process.exit(1);
}

const bot      = new TelegramBot(TOKEN, { polling: true });
const sessions = new Map();
const verified = new Set();

// ================================================================
// HELPERS
// ================================================================

function genTxId(gateway) {
  const alnum = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
  const len   = gateway === 'rocket' ? 10 : 9;
  let out     = '';
  const bytes = crypto.randomBytes(len);
  for (let i = 0; i < len; i++) out += alnum[bytes[i] % alnum.length];
  return out;
}

function getDateTime() {
  const d = new Date();
  d.setHours(d.getHours() + 6);
  const pad    = (n) => String(n).padStart(2, '0');
  const hours  = d.getHours();
  const ampm   = hours >= 12 ? 'pm' : 'am';
  const h12    = hours % 12 || 12;
  const timeStr  = `${pad(h12)}:${pad(d.getMinutes())}${ampm}`;
  const dateStr  = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${String(d.getFullYear()).slice(2)}`;
  const fullDate = `${pad(d.getDate())}-${d.toLocaleString('en-US', { month: 'short' }).toUpperCase()}-${String(d.getFullYear()).slice(2)}`;
  return { timeStr, dateStr, fullDate };
}

// Check if user is member of BOTH channels
async function checkBothChannels(userId) {
  const results = { official: false, backup: false };
  try {
    const m1 = await bot.getChatMember(OFFICIAL_CHANNEL_ID, userId);
    results.official = ['member', 'administrator', 'creator'].includes(m1.status);
  } catch { results.official = false; }
  try {
    const m2 = await bot.getChatMember(BACKUP_CHANNEL_ID, userId);
    results.backup = ['member', 'administrator', 'creator'].includes(m2.status);
  } catch { results.backup = false; }
  return results;
}

// ================================================================
// KEYBOARDS
// ================================================================

// Gate keyboard — 3 English buttons + verify
function gateKeyboard() {
  return {
    parse_mode: 'Markdown',
    reply_markup: {
      inline_keyboard: [
        [{ text: '📢 Join Official Channel',  url: OFFICIAL_CHANNEL_LINK }],
        [{ text: '🔗 Join Backup Channel',    url: BACKUP_CHANNEL_LINK   }],
        [{ text: '👍 Follow Facebook Page',   url: FACEBOOK_LINK         }],
        [{ text: '✅ Verify',                 callback_data: 'verify'    }],
      ],
    },
  };
}

// Main payment menu keyboard
function mainMenuKeyboard() {
  return {
    parse_mode: 'Markdown',
    reply_markup: {
      inline_keyboard: [
        [{ text: '💳 বিকাশ (bKash)', callback_data: 'gw:bkash' }],
        [{ text: '🟠 নগদ (Nagad)',   callback_data: 'gw:nagad'  }],
        [{ text: '🚀 রকেট (Rocket)', callback_data: 'gw:rocket' }],
        [
          { text: '📢 Official Channel', url: OFFICIAL_CHANNEL_LINK },
          { text: '🔗 Backup Channel',   url: BACKUP_CHANNEL_LINK   },
        ],
        [{ text: '📞 Support', url: `https://t.me/${BOT_USERNAME.replace('@', '')}` }],
      ],
    },
  };
}

// Not joined keyboard — shown when verify fails
function notJoinedKeyboard(missingOfficial, missingBackup) {
  const buttons = [];
  if (missingOfficial) {
    buttons.push([{ text: '📢 Join Official Channel', url: OFFICIAL_CHANNEL_LINK }]);
  }
  if (missingBackup) {
    buttons.push([{ text: '🔗 Join Backup Channel',   url: BACKUP_CHANNEL_LINK   }]);
  }
  buttons.push([{ text: '👍 Follow Facebook Page',    url: FACEBOOK_LINK         }]);
  buttons.push([{ text: '✅ Verify',                  callback_data: 'verify'    }]);
  return {
    parse_mode: 'Markdown',
    reply_markup: { inline_keyboard: buttons },
  };
}

// Back to menu keyboard
function backMenuKeyboard() {
  return {
    reply_markup: {
      inline_keyboard: [[{ text: '🏠 Main Menu', callback_data: 'menu' }]],
    },
  };
}

// ================================================================
// MESSAGES
// ================================================================

const GATE_TEXT =
  `👋 *হ্যালো! স্বাগতম।*\n\n` +
  `🤖 আমি *Cyber FXA Receipt Bot*\n` +
  `বিকাশ, নগদ ও রকেটের পেমেন্ট রসিদ তৈরি করুন সহজেই!\n\n` +
  `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
  `🔐 *বট ব্যবহার করতে নিচের কাজগুলো করুন:*\n\n` +
  `1️⃣ আমাদের Official Channel-এ Join করুন\n` +
  `2️⃣ আমাদের Backup Channel-এ Join করুন\n` +
  `3️⃣ আমাদের Facebook Page Follow করুন\n\n` +
  `সম্পন্ন হলে নিচের *✅ Verify* বাটন চাপুন।\n\n` +
  `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
  `⚠️ *সতর্কতা*\n` +
  `যদি কেউ এই বটটি খারাপ উদ্দেশ্যে ব্যবহার করে,\n` +
  `আমাদের দল *${BOT_USERNAME}* দায়ী থাকবে না।\n` +
  `এটি শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে তৈরি।`;

const MAIN_MENU_TEXT =
  `🎉 *স্বাগতম!*\n\n` +
  `✅ আপনার ভেরিফিকেশন সম্পন্ন হয়েছে।\n\n` +
  `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
  `💡 *নিচ থেকে পেমেন্ট পদ্ধতি নির্বাচন করুন:*`;

// ================================================================
// HTML RECEIPT TEMPLATES
// ================================================================

const baseCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Hind Siliguri', sans-serif; background: #fff; width: 400px; }
  .container { width: 100%; min-height: 800px; position: relative; }
`;

function htmlBkash(data) {
  return `
    <html><head><style>${baseCSS}
      .header-text{text-align:center;margin:30px 0;font-weight:600;font-size:18px}
      .header-text span.green{color:#009639}
      .header-text span.magenta{color:#e2136e}
      .check-circle{display:inline-block;width:24px;height:24px;border:2px solid #009639;border-radius:50%;color:#009639;text-align:center;line-height:20px;margin-left:10px;vertical-align:middle;font-weight:bold}
      .number-row{display:flex;justify-content:center;align-items:center;margin-bottom:30px;padding:0 20px;gap:15px}
      .circle{width:60px;height:60px;background:#d8b4e2;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#7b3d8a;font-size:30px;font-weight:500}
      .number-box h2{font-size:20px;color:#333;font-weight:600;line-height:1.2}
      .number-box p{font-size:16px;color:#888}
      .call-btn{border:1px solid #e2136e;color:#e2136e;padding:5px 15px;border-radius:5px;font-size:14px;font-weight:600;margin-left:auto}
      .grid{border-top:1px solid #eee;border-left:1px solid #eee;margin:0 20px}
      .row{display:flex;border-bottom:1px solid #eee}
      .col{flex:1;padding:15px;border-right:1px solid #eee}
      .label{font-size:14px;color:#666;margin-bottom:5px}
      .value{font-size:18px;color:#333;font-weight:600}
      .amount{font-size:20px;font-weight:700}
      .amount .currency{font-size:16px;font-weight:400}
      .reward-section{text-align:center;margin-top:30px;padding:0 20px}
      .reward-icon{width:40px;height:40px;background:#e2136e;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:white;font-size:20px;margin-bottom:10px}
      .reward-text{color:#333;font-size:16px;margin-bottom:5px}
      .reward-text b{font-size:18px}
      .reward-link{color:#e2136e;font-size:14px}
      .bottom{background:#e2136e;color:white;padding:15px 20px;position:absolute;bottom:0;width:100%;display:flex;justify-content:space-between;align-items:center;font-size:18px;font-weight:600}
      .watermark{text-align:center;font-size:11px;color:#ccc;margin-top:10px;padding-bottom:60px}
    </style></head><body>
    <div class="container">
      <div class="header-text">
        আপনার <span class="magenta">সেন্ড মানি</span> <span class="green">সফল হয়েছে</span>
        <div class="check-circle">✓</div>
      </div>
      <div class="number-row">
        <div class="circle">0</div>
        <div class="number-box"><h2>${data.receiver}</h2><p>${data.receiver}</p></div>
        <div class="call-btn">☎ কল</div>
      </div>
      <div class="grid">
        <div class="row">
          <div class="col"><div class="label">সময়</div><div class="value">${data.timeStr} ${data.dateStr}</div></div>
          <div class="col"><div class="label">ট্রানজেকশন আইডি</div><div class="value" style="font-size:15px">${data.txid} <span style="color:#e2136e">⧉</span></div></div>
        </div>
        <div class="row">
          <div class="col">
            <div class="label">সর্বমোট</div>
            <div class="value amount"><span class="currency">৳</span>${data.amount}.00</div>
            <div style="font-size:12px;color:#aaa">৳${Number(data.amount)+5} &nbsp; + ৳5</div>
          </div>
          <div class="col"><div class="label">নতুন ব্যালেন্স</div><div class="value">******** <span style="color:#e2136e">👁</span></div></div>
        </div>
        <div class="row">
          <div class="col" style="flex:100%">
            <div class="label">রেফারেন্স</div>
            <div class="value" style="font-size:15px">${data.reference || 'NA'}</div>
          </div>
        </div>
      </div>
      <div class="reward-section">
        <div class="reward-icon">★</div>
        <div class="reward-text">আপনি অর্জন করছেন<br><b>বিকাশ রিওয়ার্ড পয়েন্ট</b></div>
        <div class="reward-link">পয়েন্ট ব্যবহার করতে <u>বিকাশ রিওয়ার্ডস</u> চেক করুন!</div>
      </div>
      <div class="watermark">Generated by ${BOT_USERNAME}</div>
      <div class="bottom">হোম-এ ফিরে যাই <span>&rarr;</span></div>
    </div>
    </body></html>`;
}

function htmlNagad(data) {
  return `
    <html><head><style>${baseCSS}
      .container{padding:40px 20px}
      .top-icon{width:80px;height:80px;border:4px solid #ff9900;border-radius:50%;margin:0 auto 20px;display:flex;align-items:center;justify-content:center}
      .top-icon .check{color:#ee1c25;font-size:40px;font-weight:bold}
      .title{color:#ee1c25;font-size:22px;font-weight:700;text-align:center;margin-bottom:5px}
      .num{text-align:center;font-size:18px;color:#333;margin-bottom:40px}
      .list{display:flex;justify-content:space-between;padding:12px 0;font-size:16px}
      .list .lbl{color:#ee1c25;font-weight:500}
      .list .val{color:#333;font-weight:600}
      .divider{border-top:1px solid #eee;margin:20px 0}
      .buttons{display:flex;justify-content:space-around;padding:10px 0}
      .btn-icon{color:#ee1c25;font-size:16px;font-weight:500;display:flex;align-items:center;gap:8px}
      .home-btn{background:#ee1c25;color:white;text-align:center;padding:15px;border-radius:30px;margin-top:40px;font-weight:600;font-size:16px}
      .watermark{text-align:center;font-size:11px;color:#ccc;margin-top:15px}
    </style></head><body>
    <div class="container">
      <div class="top-icon"><span class="check">✓</span></div>
      <div class="title">সেন্ড মানি সফল</div>
      <div class="num">${data.receiver}</div>
      <div class="list"><span class="lbl">ট্রানজেকশন আইডি</span><span class="val">${data.txid}</span></div>
      <div class="list"><span class="lbl">পরিমাণ</span><span class="val">${data.amount}.00 টাকা</span></div>
      <div class="list"><span class="lbl">খরচ</span><span class="val">0.00 টাকা</span></div>
      <div class="list"><span class="lbl">সর্বমোট</span><span class="val">${data.amount}.00 টাকা</span></div>
      <div class="list"><span class="lbl">সময়</span><span class="val">${data.dateStr} ${data.timeStr}</span></div>
      <div class="list"><span class="lbl">রেফারেন্স</span><span class="val">${data.reference || 'NA'}</span></div>
      <div class="divider"></div>
      <div class="buttons">
        <div class="btn-icon">📞 কল</div>
        <div class="btn-icon">✉️ মেসেজ</div>
      </div>
      <div class="home-btn">হোম এ ফিরে যান</div>
      <div class="watermark">Generated by ${BOT_USERNAME}</div>
    </div>
    </body></html>`;
}

function htmlRocket(data) {
  return `
    <html><head><style>${baseCSS}
      .header{background:#8a2be2;color:white;padding:20px;font-size:20px;font-weight:500;display:flex;align-items:center;gap:15px}
      .card{margin:20px;padding:30px 20px;border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,.05);border:1px solid #eee}
      .logo{text-align:center;margin-bottom:10px}
      .title{text-align:center;font-size:20px;color:#333;font-weight:500;margin-bottom:30px}
      .section-title{font-weight:600;font-size:18px;color:#333;margin:20px 0 15px}
      .row{display:flex;justify-content:space-between;margin-bottom:15px;font-size:16px}
      .row span:first-child{color:#555}
      .row span:last-child{font-weight:500;color:#222}
      .divider{border-top:1px solid #ddd;margin:20px 0}
      .footer{text-align:center;color:#888;font-size:13px;margin-top:30px;margin-bottom:10px}
      .buttons{display:flex;gap:15px;margin-top:20px}
      .btn{flex:1;background:#8a2be2;color:white;text-align:center;padding:12px;border-radius:25px;font-weight:600;font-size:16px}
      .watermark{text-align:center;font-size:11px;color:#ccc;margin:15px 20px}
    </style></head><body>
    <div class="header"><span>&larr;</span> Receipt</div>
    <div class="card">
      <div class="logo"><div style="color:#8a2be2;font-size:24px;font-weight:bold">ROCKET</div></div>
      <div class="title">Send Money</div>
      <div class="section-title">Transaction Information:</div>
      <div class="row"><span>Transaction ID</span><span>${data.txid}</span></div>
      <div class="row"><span>Transaction Date</span><span>${data.fullDate} ${data.timeStr}</span></div>
      <div class="row"><span>Transaction Amount</span><span>${data.amount}.00</span></div>
      <div class="row"><span>Fee Amount</span><span>0.00</span></div>
      <div class="section-title">Other Information:</div>
      <div class="row"><span>Sender A/C No.</span><span>${data.sender}</span></div>
      <div class="row"><span>Receiver A/C No.</span><span>${data.receiver}</span></div>
      <div class="row"><span>Reference</span><span>${data.reference || 'NA'}</span></div>
      <div class="footer">This receipt generated electronically.</div>
      <div class="divider"></div>
      <div class="buttons"><div class="btn">SAVE</div><div class="btn">SHARE</div></div>
    </div>
    <div class="watermark">Generated by ${BOT_USERNAME}</div>
    </body></html>`;
}

// ================================================================
// PUPPETEER
// ================================================================

let browser;

async function initBrowser() {
  browser = await puppeteer.launch({
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    headless: 'new',
  });
  console.log('[browser] Puppeteer ready.');
}
initBrowser();

async function generateImage(gateway, data) {
  const page = await browser.newPage();
  await page.setViewport({ width: 400, height: 850, deviceScaleFactor: 3 });
  let html =
    gateway === 'bkash'  ? htmlBkash(data)  :
    gateway === 'nagad'  ? htmlNagad(data)  :
    htmlRocket(data);
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1500));
  const buffer = await page.screenshot({ fullPage: true });
  await page.close();
  return buffer;
}

// ================================================================
// BOT COMMANDS
// ================================================================

// /start
bot.onText(/^\/start$/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  sessions.delete(chatId);

  if (verified.has(userId)) {
    return bot.sendMessage(chatId, MAIN_MENU_TEXT, mainMenuKeyboard());
  }
  return bot.sendMessage(chatId, GATE_TEXT, gateKeyboard());
});

// /menu
bot.onText(/^\/menu$/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  if (!verified.has(userId)) {
    return bot.sendMessage(chatId,
      `🔐 *অ্যাক্সেস নেই!*\n\nপ্রথমে চ্যানেলে জয়েন করুন এবং ভেরিফাই করুন।`,
      gateKeyboard()
    );
  }
  sessions.delete(chatId);
  return bot.sendMessage(chatId, MAIN_MENU_TEXT, mainMenuKeyboard());
});

// /help
bot.onText(/^\/help$/, (msg) => {
  bot.sendMessage(msg.chat.id,
    `📖 *Cyber FXA Receipt Bot — Help*\n\n` +
    `💳 *বিকাশ* — সেন্ড মানি রসিদ\n` +
    `🟠 *নগদ* — সেন্ড মানি রসিদ\n` +
    `🚀 *রকেট* — সেন্ড মানি রসিদ\n\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `📌 *Commands:*\n` +
    `/start — বট শুরু করুন\n` +
    `/menu — মেনুতে ফিরুন\n` +
    `/help — সাহায্য\n` +
    `/about — বট সম্পর্কে\n` +
    `/status — আমার ভেরিফিকেশন স্ট্যাটাস\n\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `⚠️ শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে।\n` +
    `Developed by ${BOT_USERNAME}`,
    { parse_mode: 'Markdown' }
  );
});

// /about
bot.onText(/^\/about$/, (msg) => {
  bot.sendMessage(msg.chat.id,
    `ℹ️ *Cyber FXA Receipt Bot*\n\n` +
    `🤖 *Bot:* Cyber FXA Receipt Bot\n` +
    `👨‍💻 *Developer:* ${BOT_USERNAME}\n` +
    `📢 *Official:* ${OFFICIAL_CHANNEL_LINK}\n` +
    `🔗 *Backup:* ${BACKUP_CHANNEL_LINK}\n` +
    `📘 *Facebook:* ${FACEBOOK_LINK}\n\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `✅ *Supported Gateways:*\n` +
    `• বিকাশ (bKash)\n` +
    `• নগদ (Nagad)\n` +
    `• রকেট (Rocket)\n\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `⚠️ শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে।`,
    {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [{ text: '📢 Official Channel', url: OFFICIAL_CHANNEL_LINK }],
          [{ text: '🔗 Backup Channel',   url: BACKUP_CHANNEL_LINK   }],
          [{ text: '👍 Facebook Page',    url: FACEBOOK_LINK         }],
        ],
      },
    }
  );
});

// /status
bot.onText(/^\/status$/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const ch     = await checkBothChannels(userId);
  const isVerified = verified.has(userId);

  bot.sendMessage(chatId,
    `📊 *আপনার স্ট্যাটাস:*\n\n` +
    `📢 Official Channel : ${ch.official ? '✅ Joined'   : '❌ Not Joined'}\n` +
    `🔗 Backup Channel   : ${ch.backup   ? '✅ Joined'   : '❌ Not Joined'}\n` +
    `🔐 Verification     : ${isVerified  ? '✅ Verified' : '❌ Not Verified'}\n`,
    {
      parse_mode: 'Markdown',
      reply_markup: !isVerified ? notJoinedKeyboard(!ch.official, !ch.backup).reply_markup : undefined,
    }
  );
});

// ================================================================
// CALLBACK QUERY HANDLER
// ================================================================

bot.on('callback_query', async (q) => {
  const chatId    = q.message.chat.id;
  const msgId     = q.message.message_id;
  const userId    = q.from.id;
  const firstName = q.from.first_name || 'বন্ধু';
  const data      = q.data || '';

  // ── VERIFY ──────────────────────────────────────────────────
  if (data === 'verify') {
    const ch = await checkBothChannels(userId);

    // Both channels not joined
    if (!ch.official && !ch.backup) {
      await bot.answerCallbackQuery(q.id, {
        text:       '❌ আপনি এখনো দুটি চ্যানেলেই জয়েন করেননি! Join করুন।',
        show_alert: true,
      });
      return;
    }

    // Official not joined
    if (!ch.official) {
      await bot.answerCallbackQuery(q.id, {
        text:       '❌ আপনি Official Channel-এ এখনো জয়েন করেননি! আগে Join করুন।',
        show_alert: true,
      });
      return;
    }

    // Backup not joined
    if (!ch.backup) {
      await bot.answerCallbackQuery(q.id, {
        text:       '❌ আপনি Backup Channel-এ এখনো জয়েন করেননি! আগে Join করুন।',
        show_alert: true,
      });
      return;
    }

    // Both joined — verify success
    verified.add(userId);
    sessions.delete(chatId);

    await bot.answerCallbackQuery(q.id, {
      text:       `✅ ভেরিফিকেশন সফল! স্বাগতম, ${firstName}!`,
      show_alert: true,
    });

    return bot.sendMessage(chatId,
      `🎉 *স্বাগতম, ${firstName}!*\n\n` +
      `✅ আপনার ভেরিফিকেশন সফলভাবে সম্পন্ন হয়েছে!\n\n` +
      `আমাদের দুটি চ্যানেলে যোগ দেওয়ার জন্য ধন্যবাদ! 🙏\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `💡 *নিচ থেকে পেমেন্ট পদ্ধতি নির্বাচন করুন:*`,
      mainMenuKeyboard()
    );
  }

  // ── GATEWAY SELECT ──────────────────────────────────────────
  if (data.startsWith('gw:')) {
    if (!verified.has(userId)) {
      await bot.answerCallbackQuery(q.id, {
        text:       '🔐 আপনি ভেরিফাইড নন! প্রথমে চ্যানেলে জয়েন করে ভেরিফাই করুন।',
        show_alert: true,
      });
      return bot.sendMessage(chatId, GATE_TEXT, gateKeyboard());
    }

    await bot.answerCallbackQuery(q.id);
    const gateway = data.slice(3);
    sessions.set(chatId, { step: 'await_number', gateway });

    const gwName =
      gateway === 'bkash' ? '💳 বিকাশ' :
      gateway === 'nagad' ? '🟠 নগদ'    : '🚀 রকেট';

    return bot.sendMessage(chatId,
      `${gwName} নির্বাচন করা হয়েছে ✅\n\n` +
      `📱 *প্রেরকের নম্বর* লিখুন:\n` +
      `_(উদাহরণ: 01712345678)_`,
      { parse_mode: 'Markdown' }
    );
  }

  // ── BACK TO MENU ────────────────────────────────────────────
  if (data === 'menu') {
    await bot.answerCallbackQuery(q.id);
    if (!verified.has(userId)) {
      return bot.sendMessage(chatId, GATE_TEXT, gateKeyboard());
    }
    sessions.delete(chatId);
    return bot.sendMessage(chatId, MAIN_MENU_TEXT, mainMenuKeyboard());
  }

  await bot.answerCallbackQuery(q.id);
});

// ================================================================
// MESSAGE HANDLER
// ================================================================

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const text   = (msg.text || '').trim();

  if (text.startsWith('/')) return;

  const session = sessions.get(chatId);

  // Not verified — show gate
  if (!verified.has(userId) && !session) {
    return bot.sendMessage(chatId, GATE_TEXT, gateKeyboard());
  }

  // No active session
  if (!session) {
    return bot.sendMessage(chatId,
      `🔄 মেনুতে ফিরতে নিচের বাটন চাপুন:`,
      backMenuKeyboard()
    );
  }

  // ── await_number ────────────────────────────────────────────
  if (session.step === 'await_number') {
    if (!/^01\d{9}$/.test(text)) {
      return bot.sendMessage(chatId,
        `❌ *ভুল নম্বর!*\n\n১১ ডিজিটের বাংলাদেশি নম্বর দিন।\n_(উদাহরণ: 01712345678)_`,
        { parse_mode: 'Markdown' }
      );
    }
    session.number = text;
    session.step   = 'await_amount';
    sessions.set(chatId, session);
    return bot.sendMessage(chatId,
      `✅ নম্বর সংরক্ষিত!\n\n💰 *কত টাকা পাঠাবেন?*\n_(উদাহরণ: 500 বা 1500)_`,
      { parse_mode: 'Markdown' }
    );
  }

  // ── await_amount ────────────────────────────────────────────
  if (session.step === 'await_amount') {
    const amount = Number(text.replace(/,/g, ''));
    if (!Number.isFinite(amount) || amount <= 0 || amount > 500000) {
      return bot.sendMessage(chatId,
        `❌ *ভুল পরিমাণ!*\n\nসঠিক সংখ্যা দিন।\n_(উদাহরণ: 500)_`,
        { parse_mode: 'Markdown' }
      );
    }
    session.amount = amount;

    if (session.gateway === 'rocket') {
      session.step = 'await_receiver';
      sessions.set(chatId, session);
      return bot.sendMessage(chatId,
        `✅ পরিমাণ সংরক্ষিত!\n\n📱 *রিসিভারের নম্বর* লিখুন:\n_(যাকে টাকা পাঠাচ্ছেন)_`,
        { parse_mode: 'Markdown' }
      );
    } else {
      session.step = 'await_reference';
      sessions.set(chatId, session);
      return bot.sendMessage(chatId,
        `✅ পরিমাণ সংরক্ষিত!\n\n📝 *রেফারেন্স* লিখুন:\n_(না থাকলে* NA *লিখুন)_`,
        { parse_mode: 'Markdown' }
      );
    }
  }

  // ── await_reference (bkash/nagad) ───────────────────────────
  if (session.step === 'await_reference') {
    session.reference = text || 'NA';
    session.step      = 'done';
    sessions.set(chatId, session);
    return finalizeReceipt(chatId, session);
  }

  // ── await_receiver (rocket) ─────────────────────────────────
  if (session.step === 'await_receiver') {
    if (!/^01\d{9}$/.test(text)) {
      return bot.sendMessage(chatId,
        `❌ *ভুল রিসিভার নম্বর!*\n\n১১ ডিজিটের নম্বর দিন।`,
        { parse_mode: 'Markdown' }
      );
    }
    session.receiver = text;
    session.step     = 'await_reference_rocket';
    sessions.set(chatId, session);
    return bot.sendMessage(chatId,
      `✅ রিসিভার নম্বর সংরক্ষিত!\n\n📝 *রেফারেন্স* লিখুন:\n_(না থাকলে* NA *লিখুন)_`,
      { parse_mode: 'Markdown' }
    );
  }

  // ── await_reference_rocket ──────────────────────────────────
  if (session.step === 'await_reference_rocket') {
    session.reference = text || 'NA';
    session.step      = 'done';
    sessions.set(chatId, session);
    return finalizeReceipt(chatId, session);
  }
});

// ================================================================
// FINALIZE RECEIPT
// ================================================================

async function finalizeReceipt(chatId, session) {
  const typingMsg = await bot.sendMessage(chatId,
    `⏳ *আপনার রসিদ তৈরি হচ্ছে...*\n\nঅনুগ্রহ করে একটু অপেক্ষা করুন। 🔄`,
    { parse_mode: 'Markdown' }
  );

  const now        = getDateTime();
  session.txid     = genTxId(session.gateway);

  const data = {
    sender:    session.number,
    receiver:  session.gateway === 'rocket' ? session.receiver : session.number,
    amount:    session.amount,
    txid:      session.txid,
    timeStr:   now.timeStr,
    dateStr:   now.dateStr,
    fullDate:  now.fullDate,
    reference: session.reference || 'NA',
  };

  try {
    const imageBuffer = await generateImage(session.gateway, data);
    await bot.deleteMessage(chatId, typingMsg.message_id).catch(() => {});

    const gwName =
      session.gateway === 'bkash' ? 'বিকাশ' :
      session.gateway === 'nagad' ? 'নগদ'    : 'রকেট';

    await bot.sendPhoto(chatId, imageBuffer, {
      caption:
        `✅ *${gwName} রসিদ সফলভাবে তৈরি হয়েছে!*\n\n` +
        `🔖 *TxID:* \`${session.txid}\`\n` +
        `💰 *পরিমাণ:* ৳${session.amount}.00\n` +
        `📱 *নম্বর:* ${session.number}\n` +
        `📝 *রেফারেন্স:* ${data.reference}\n` +
        `🕐 *সময়:* ${now.timeStr} ${now.dateStr}\n\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `⚠️ শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে।\n` +
        `Developed by ${BOT_USERNAME}`,
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [{ text: '🔄 আরেকটি রসিদ তৈরি করুন', callback_data: 'menu' }],
          [
            { text: '📢 Official Channel', url: OFFICIAL_CHANNEL_LINK },
            { text: '🔗 Backup Channel',   url: BACKUP_CHANNEL_LINK   },
          ],
        ],
      },
    });

  } catch (err) {
    console.error('[render]', err);
    await bot.deleteMessage(chatId, typingMsg.message_id).catch(() => {});
    await bot.sendMessage(chatId,
      `❌ রসিদ তৈরি করতে সমস্যা হয়েছে।\nআবার চেষ্টা করুন।`,
      backMenuKeyboard()
    );
  }

  sessions.delete(chatId);
}

// ================================================================
// ERROR HANDLING
// ================================================================

bot.on('polling_error', (e) => console.error('[polling]', e.message));
process.on('unhandledRejection', (r) => console.error('[unhandled]', r));
console.log(`[boot] Cyber FXA Bot online. Channels: ${OFFICIAL_CHANNEL_ID} | ${BACKUP_CHANNEL_ID}`);
