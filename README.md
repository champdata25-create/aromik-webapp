# AROMIK — Telegram Web App & Bot (24/7)

Asl Android loyihasidagi ortiqcha `.apk` (95 MB) va reklama `.mp4` (110 MB) fayllarsiz tayyorlangan yengil Telegram Web App + Bot loyihasi (~1.1 MB).

## 24/7 ishlashi uchun eng oson bepul usul (Render.com)

Kompyuter o'chganida ham bot va Mini App 24/7 ishlashi uchun uni bulutli serverga (masalan, Render'ga) joylash kerak:

1. Ushbu `aromik-webapp` papkasini GitHub'ga yuklang (`.env` fayli `.gitignore` orqali yashirilgan, shuning uchun token xavfsiz qoladi).
2. [Render.com](https://render.com) ga kiring → **New +** → **Blueprint** (yoki **Web Service**) → GitHub repozitoriyingizni tanlang.
   - `render.yaml` fayli borligi uchun barcha sozlamalar avtomatik tanlanadi.
3. **Environment Variables** bo'limida `BOT_TOKEN` ga bot tokeningizni kiriting.
4. **Deploy** tugmasini bosing.
   - Render sizga `https://aromik-webapp.onrender.com` kabi HTTPS manzil beradi (`RENDER_EXTERNAL_URL` avtomatik o'qiladi).
   - Server ishga tushishi bilan botda **Webhook** va **Menu Button** avtomatik sozlanadi — `@aromik_Rbot` 24/7 ishlaydi.

> Eslatma: Render bepul rejasi 15 daqiqa harakatsizlikdan keyin uxlab qolsa ham, Telegram Webhook so'rovi kelishi bilan serverni avtomatik uyg'otadi. To'liq uxlamasdan ishlashi uchun Railway, Fly.io yoki VPS (Docker orqali) dan foydalanish mumkin.

## Docker / VPS orqali 24/7 ishga tushirish

```bash
docker build -t aromik-webapp .
docker run -d --restart unless-stopped -p 3000:3000 \
  -e BOT_TOKEN="SIZNING_BOT_TOKEN" \
  -e WEBAPP_URL="https://sizning-domeningiz.uz" \
  -e USE_WEBHOOK=1 \
  aromik-webapp
```
