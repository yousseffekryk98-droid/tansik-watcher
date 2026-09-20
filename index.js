// Egypt Tansik Result Watcher
// Node.js 18+
// No Chromium, Playwright, Puppeteer, or npm packages required.

const URL = 'https://tansik.digital.gov.eg/application/';
const WAITING_TEXT = 'الان مراجعة الرغبات';
const CHECK_INTERVAL_MS = 5 * 60 * 1000;
const CONFIRMATION_DELAY_MS = 15 * 1000;
const REQUEST_TIMEOUT_MS = 30 * 1000;

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_IDS = (process.env.TELEGRAM_CHAT_IDS || '')
  .split(',')
  .map((id) => id.trim())
  .filter(Boolean);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cairoTime() {
  return new Date().toLocaleString('en-EG', {
    timeZone: 'Africa/Cairo',
  });
}

function validateConfig() {
  if (!TELEGRAM_BOT_TOKEN) {
    console.error('❌ Missing TELEGRAM_BOT_TOKEN environment variable.');
    process.exit(1);
  }

  if (TELEGRAM_CHAT_IDS.length === 0) {
    console.error('❌ Missing TELEGRAM_CHAT_IDS environment variable.');
    console.error('Example: TELEGRAM_CHAT_IDS="123456789,-1001234567890"');
    process.exit(1);
  }
}

async function sendTelegram(message) {
  const endpoint = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

  for (const chatId of TELEGRAM_CHAT_IDS) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          disable_web_page_preview: false,
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      const result = await response.json();

      if (!result.ok) {
        console.error(
          `❌ Telegram failed for chat ${chatId}: ${result.description || 'Unknown error'}`
        );
        continue;
      }

      console.log(`✅ Telegram notification sent to ${chatId}`);
    } catch (error) {
      console.error(
        `❌ Telegram request failed for chat ${chatId}: ${error.message}`
      );
    }
  }
}

async function checkCoordination() {
  console.log('');
  console.log('==========================================');
  console.log(`🔍 Checking Tansik: ${cairoTime()}`);
  console.log('==========================================');

  try {
    const separator = URL.includes('?') ? '&' : '?';
    const requestUrl = `${URL}${separator}_watcher=${Date.now()}`;

    const response = await fetch(requestUrl, {
      method: 'GET',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
          'AppleWebKit/537.36 (KHTML, like Gecko) ' +
          'Chrome/140.0.0.0 Safari/537.36',
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'ar-EG,ar;q=0.9,en-US;q=0.8,en;q=0.7',
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    console.log(`HTTP Status: ${response.status}`);

    if (!response.ok) {
      console.log(`⚠️ Website returned HTTP ${response.status}. No alert sent.`);
      return 'ERROR';
    }

    const html = await response.text();

    if (!html || html.trim().length < 100) {
      console.log('⚠️ Website returned an empty/incomplete page. No alert sent.');
      return 'ERROR';
    }

    console.log(`📄 Received ${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB`);

    if (html.includes(WAITING_TEXT)) {
      console.log(`⏳ Found: "${WAITING_TEXT}"`);
      console.log('❌ Coordination is NOT out yet.');
      return 'WAITING';
    }

    console.log(`⚠️ "${WAITING_TEXT}" was NOT found.`);
    return 'POSSIBLE_RELEASE';
  } catch (error) {
    console.error(`❌ Website check failed: ${error.message}`);
    return 'ERROR';
  }
}

async function main() {
  validateConfig();

  console.log(`
================================================
🇪🇬 EGYPT TANSIK RESULT WATCHER
================================================

Website:
${URL}

Watching for:
"${WAITING_TEXT}"

Interval:
5 minutes

Runtime:
Node.js 18+ only — zero npm dependencies
================================================
`);

  while (true) {
    const result = await checkCoordination();

    if (result === 'POSSIBLE_RELEASE') {
      console.log('');
      console.log('🚨 Possible release detected.');
      console.log('🔄 Confirming again in 15 seconds...');

      await sleep(CONFIRMATION_DELAY_MS);

      const confirmation = await checkCoordination();

      if (confirmation === 'POSSIBLE_RELEASE') {
        console.log('');
        console.log('==========================================');
        console.log('🚨🚨🚨 Coordination out! 🚨🚨🚨');
        console.log('==========================================');

        await sendTelegram(
          `🚨🚨🚨 التنسيق ظهر! 🚨🚨🚨

🎉 Coordination out!

العبارة:
"${WAITING_TEXT}"

لم تعد موجودة على موقع التنسيق، وتم التأكد مرتين.

افتح موقع التنسيق الآن:
${URL}`
        );

        console.log('✅ Release confirmed and Telegram notification sent.');
        console.log('✅ Watcher finished.');
        process.exit(0);
      }

      console.log('⚠️ Second check did not confirm a release.');
      console.log('Monitoring will continue.');
    }

    console.log('');
    console.log('⏰ Next check in 5 minutes...');
    await sleep(CHECK_INTERVAL_MS);
  }
}

process.on('SIGINT', () => {
  console.log('\n👋 Watcher stopped manually.');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n👋 Watcher stopped.');
  process.exit(0);
});

main().catch((error) => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
