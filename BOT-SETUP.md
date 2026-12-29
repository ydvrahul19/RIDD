# WhatsApp bot setup

The code is ready. These steps connect it to your accounts. Do them in order.

## Before you start

- The bot uses **80942 85616** together with the WhatsApp Business app on your phone.
- **Back up your chats** in the app, and update it to the latest version (2.24.17 or higher).
- Keep your business registration papers ready. The business name you enter must match them exactly.
- **Never delete WhatsApp Business** from the phone or register this number directly with Meta. Open the app at least once a week.
- After connecting, WhatsApp Web is logged out once. Link it again.

## 1. Google Sheet (patient register)

1. Create a new Google Sheet, e.g. "Riddhi Patients". Do not share it by public link.
2. Extensions > Apps Script. Delete what is there, paste all of `google-sheet/Code.gs`, save.
3. Choose `setup` at the top, press Run, allow access. The tabs appear in the sheet.
4. In the execution log, copy the `SHEET_SECRET`.
5. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Copy the address ending in `/exec` (this is `SHEET_URL`). "Anyone" is needed for the bot to reach it; every request without the secret is refused.

To get Excel: File > Download > Microsoft Excel (.xlsx).

## 2. YCloud (connects the bot to your number)

1. Make a free account at ycloud.com.
2. Open **WhatsApp accounts > Create Channel** and choose **WhatsApp Business APP Coexistence**. Do not choose the option for a new number.
3. Choose **Connect by QR code**, enter your business name, website `https://www.riddhimedical.in` and 80942 85616. Scan the QR code from the WhatsApp Business app. Keep the app open until it finishes.
4. Complete Business Verification when asked.
5. Add a small balance for message charges.
6. Copy the **API key** (Developers > API Keys) and the **WABA ID** (WhatsApp accounts).

If YCloud says your number is not eligible, stop there. Do not try another option on that number.

## 3. Prescription reader

Create an API key at platform.claude.com and add a little credit. Without it the bot still works, but Bharat types the details.

## 4. Vercel

1. Push this folder to your GitHub repo.
2. Project > Settings > Environment Variables: add everything listed in `.env.example`. `STAFF_NUMBERS` is Bharat's own WhatsApp number with 91 in front. Only these numbers can add patients. It must be a different number from 80942 85616.
3. Redeploy.

Never paste these keys in chat, WhatsApp or GitHub.

## 5. Connect and submit the messages

1. YCloud > Developers > Webhooks > add `https://www.riddhimedical.in/api/whatsapp`. Tick **whatsapp.inbound_message.received** and **whatsapp.message.updated**. Copy the secret it shows into Vercel as `YCLOUD_WEBHOOK_SECRET`, then redeploy.
2. On a computer with Node.js, copy `.env.example` to `.env.local`, fill it, then run:
   `npm install` and `node --env-file=.env.local scripts/create-templates.mjs`
3. Wait until YCloud shows the templates as Approved. Meta may change the food template to "Marketing", which costs more.

## 6. Doctor approves the food advice

Open the **Food Advice** tab. The tips there are only drafts. Dr. Babulal or Dr. Sarita should correct each one, then type `YES` in Approved and their name in Approved by. Until both are filled, patients get the follow-up without food advice.

## 7. Test before real patients

From Bharat's phone send `help`, then a test patient using your own number and `Follow up: 1`. The message comes the next morning between about 10 and 11.

## Daily use (for Bharat)

Everything Bharat sends to 80942 85616 goes to the bot. For normal talk with you, he should use your other number.

1. Ask the patient: "Can we send you WhatsApp messages about your health?"
2. Send a clear photo of the prescription. Put the mobile number in the caption: `Mobile: 9876543210`
3. Match name, number and every medicine with the paper. To correct one, send e.g. `Medicines: Telma 40 1-0-0`
4. Tap **Save + follow-up** (patient said yes) or **Save only** (patient said no).

`today` shows today's list and anyone whose message failed.

## What patients get

| Message | When |
|---|---|
| Health check, with approved food advice | 5 days after the visit (change with `Follow up: 4`) |
| Medicine reminder | 2 days before medicines finish, if `Refill: 30` was sent |
| Next visit reminder | 1 day before, if `Next visit: 12/01/2027` was sent |

"About the same", "Feeling worse" or a typed first reply alerts Bharat. After that, the bot stays quiet and you answer the chat yourself in the app. STOP ends all messages.
Follow-ups more than 3 days late are marked "Missed", not sent.
The bot is not an emergency service: someone must watch the alerts.
