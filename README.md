# 🇪🇬 Egypt Tansik Result Watcher

A tiny open-source Node.js script that watches the official Egyptian Tansik website and sends a Telegram notification when the coordination result appears.

سكريبت Node.js خفيف ومفتوح المصدر لمتابعة موقع التنسيق المصري الرسمي وإرسال إشعار على Telegram فور ظهور نتيجة التنسيق.

---

## English

### What it does

The script checks:

`https://tansik.digital.gov.eg/application/`

every **5 minutes**.

It looks for this exact text:

`الان مراجعة الرغبات`

The logic is:

- If the text exists, the coordination result is still not released.
- If the text disappears, the script waits 15 seconds and checks again.
- If the text is still missing on the second check, it prints:
  `Coordination out!`
- Then it sends a Telegram notification and exits.

### Why this project is lightweight

This project does **not** use:

- Chromium
- Playwright
- Puppeteer
- Selenium
- Any npm dependency

It uses the built-in `fetch()` available in **Node.js 18+**.

### Requirements

- Node.js 18 or newer
- Internet connection
- A Telegram bot
- Your Telegram chat ID or group chat ID

### Create a Telegram bot

1. Open Telegram.
2. Search for **@BotFather**.
3. Send:
   `/newbot`
4. Follow the instructions.
5. Copy the bot token.

Do **not** commit your Telegram token to GitHub.

### Find your Telegram chat ID

1. Open your bot in Telegram.
2. Send it a message such as:
   `/start`
3. Open this URL in your browser, replacing `YOUR_BOT_TOKEN`:

   `https://api.telegram.org/botYOUR_BOT_TOKEN/getUpdates`

4. Find:

   `"chat":{"id":123456789}`

That number is your chat ID.

For a Telegram group, add the bot to the group, send a message in the group, then check `getUpdates` again. Group IDs are often negative numbers.

### Run on Windows PowerShell

```powershell
$env:TELEGRAM_BOT_TOKEN="YOUR_BOT_TOKEN"
$env:TELEGRAM_CHAT_IDS="123456789"
node index.js
```

For multiple users or groups:

```powershell
$env:TELEGRAM_BOT_TOKEN="YOUR_BOT_TOKEN"
$env:TELEGRAM_CHAT_IDS="123456789,987654321,-1001234567890"
node index.js
```

### Run on Windows Command Prompt

```cmd
set TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN
set TELEGRAM_CHAT_IDS=123456789
node index.js
```

### Run on macOS / Linux

```bash
TELEGRAM_BOT_TOKEN="YOUR_BOT_TOKEN" \
TELEGRAM_CHAT_IDS="123456789" \
node index.js
```

### Example output

While results are not released:

```text
🔍 Checking Tansik...
HTTP Status: 200
⏳ Found: "الان مراجعة الرغبات"
❌ Coordination is NOT out yet.
⏰ Next check in 5 minutes...
```

When the phrase disappears twice:

```text
🚨🚨🚨 Coordination out! 🚨🚨🚨
✅ Telegram notification sent
```

### Telegram message

The bot sends a message similar to:

```text
🚨🚨🚨 التنسيق ظهر! 🚨🚨🚨

🎉 Coordination out!

العبارة:
"الان مراجعة الرغبات"

لم تعد موجودة على موقع التنسيق، وتم التأكد مرتين.
```

### Important limitation

This watcher checks the HTML returned by the website.

If the Tansik website changes its wording, page structure, or starts rendering this message only through client-side JavaScript, the script may need to be updated.

The script also intentionally verifies the missing phrase twice before sending an alert to reduce false notifications caused by temporary website errors.

---

## العربية

### المشروع بيعمل إيه؟

السكريبت بيراقب موقع التنسيق الرسمي:

`https://tansik.digital.gov.eg/application/`

كل **5 دقائق**.

ويدور على العبارة:

`الان مراجعة الرغبات`

المنطق كالتالي:

- لو العبارة موجودة، يبقى نتيجة التنسيق لسه ما ظهرتش.
- لو العبارة اختفت، السكريبت يستنى 15 ثانية ويعمل فحص مرة ثانية.
- لو العبارة ما زالت غير موجودة في الفحص الثاني، يطبع:
  `Coordination out!`
- وبعدها يرسل إشعار Telegram ويقفل السكريبت.

### ليه المشروع خفيف؟

المشروع لا يستخدم:

- Chromium
- Playwright
- Puppeteer
- Selenium
- أي npm packages إضافية

كل اللي محتاجه هو **Node.js 18 أو أحدث** لأن `fetch()` موجودة بالفعل داخل Node.js.

### المتطلبات

- Node.js 18 أو أحدث
- اتصال بالإنترنت
- Telegram Bot
- Chat ID بتاعك أو Chat ID لجروب Telegram

### إنشاء Telegram Bot

1. افتح Telegram.
2. ابحث عن **@BotFather**.
3. ابعت:
   `/newbot`
4. كمل الخطوات.
5. انسخ الـ Bot Token.

مهم جدًا: **ما ترفعش الـ Bot Token على GitHub**.

### معرفة الـ Chat ID

1. افتح البوت بتاعك.
2. ابعت له:
   `/start`
3. افتح الرابط التالي بعد استبدال `YOUR_BOT_TOKEN`:

   `https://api.telegram.org/botYOUR_BOT_TOKEN/getUpdates`

4. دور على:

   `"chat":{"id":123456789}`

الرقم ده هو الـ Chat ID.

لو هتستخدم جروب Telegram، ضيف البوت للجروب وابعت رسالة في الجروب وبعدها افتح `getUpdates` مرة ثانية.

غالبًا Chat ID الخاص بالجروبات بيكون رقم سالب.

### التشغيل على Windows PowerShell

```powershell
$env:TELEGRAM_BOT_TOKEN="YOUR_BOT_TOKEN"
$env:TELEGRAM_CHAT_IDS="123456789"
node index.js
```

لإرسال الإشعار لأكثر من شخص أو جروب:

```powershell
$env:TELEGRAM_BOT_TOKEN="YOUR_BOT_TOKEN"
$env:TELEGRAM_CHAT_IDS="123456789,987654321,-1001234567890"
node index.js
```

### التشغيل على CMD

```cmd
set TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN
set TELEGRAM_CHAT_IDS=123456789
node index.js
```

### التشغيل على Linux أو macOS

```bash
TELEGRAM_BOT_TOKEN="YOUR_BOT_TOKEN" \
TELEGRAM_CHAT_IDS="123456789" \
node index.js
```

### مثال أثناء الانتظار

```text
🔍 Checking Tansik...
HTTP Status: 200
⏳ Found: "الان مراجعة الرغبات"
❌ Coordination is NOT out yet.
⏰ Next check in 5 minutes...
```

### عند ظهور النتيجة

```text
🚨🚨🚨 Coordination out! 🚨🚨🚨
✅ Telegram notification sent
```

### ملاحظة مهمة

السكريبت بيعتمد على محتوى الـ HTML اللي بيرجعه موقع التنسيق.

لو الموقع غيّر العبارة أو طريقة عرض الصفحة أو بدأ يعرض النص باستخدام JavaScript فقط، ممكن السكريبت يحتاج تحديث.

عشان نقلل احتمالية إرسال إشعار غلط، السكريبت بيتأكد مرتين إن العبارة اختفت قبل ما يرسل إشعار Telegram.

---

## Security

Never hard-code or commit your Telegram bot token.

The project reads these environment variables:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_IDS`

---

## Project keywords

Tansik Egypt, Egypt university coordination, university admission results, تنسيق الجامعات, نتيجة التنسيق, التنسيق, Telegram bot, Node.js watcher.

---

## Disclaimer

This is an unofficial community project. It is not affiliated with the Egyptian Ministry of Higher Education, the Digital Egypt platform, or the official Tansik service.

هذا مشروع مجتمعي غير رسمي، وليس تابعًا لوزارة التعليم العالي المصرية أو منصة مصر الرقمية أو خدمة التنسيق الرسمية.

---

## License

MIT License. See [LICENSE](./LICENSE).

Contributions, fixes, and improvements are welcome.
