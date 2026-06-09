#!/bin/bash
# ==========================================
# HiNet Landing — Hostinger Deploy Script
# شغّل هذا الملف على السيرفر بعد رفع الكود:
#   chmod +x deploy.sh
#   ./deploy.sh
# ==========================================

echo "🚀 Starting HiNet deploy..."

# 1. تثبيت الـ packages
echo "📦 Installing dependencies..."
npm install --production=false

# 2. بناء المشروع
echo "🔨 Building project..."
npm run build

# 3. نسخ الـ public و static للـ standalone
echo "📂 Copying static files to standalone..."
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static

# 4. تشغيل أو إعادة تشغيل PM2
echo "⚡ Starting/Restarting with PM2..."
if pm2 list | grep -q "hinet-landing"; then
  pm2 restart hinet-landing
else
  pm2 start ecosystem.config.js
  pm2 save
fi

echo "✅ Deploy complete! App running on port 3000"
echo "🌐 Check status: pm2 status"
