# Mohammed Almarzooq — Portfolio

موقعي الشخصي كمطور ومصمم، مبني بـ React + Vite + TailwindCSS مع أنيميشن باستخدام Framer Motion.

## 🚀 التقنيات المستخدمة

- **React 19** — واجهة المستخدم
- **Vite** — أداة البناء والتطوير
- **TailwindCSS 4** — التنسيق والتصميم
- **Framer Motion** — الحركات والأنيميشن
- **TypeScript** — أمان الأنواع
- **Vercel Speed Insights** — تتبع الأداء

## 📦 التشغيل محلياً

**المتطلبات:** Node.js

1. ثبّت المكتبات:
   ```bash
   npm install
   ```

2. شغّل التطبيق:
   ```bash
   npm run dev
   ```

3. افتح المتصفح على: `http://localhost:3000`

## 🏗️ البناء للنشر

```bash
npm run build
```

الملفات الجاهزة للنشر تكون في مجلد `dist/`.

## 📁 هيكل المشروع

```
├── index.html              # نقطة الدخول
├── src/
│   ├── main.tsx            # ملف التشغيل الرئيسي
│   ├── App.tsx             # المكون الرئيسي
│   ├── index.css           # الأنماط العامة
│   └── components/         # المكونات
│       ├── Hero.tsx         # قسم الترحيب
│       ├── Navbar.tsx       # شريط التنقل
│       ├── LoadingScreen.tsx # شاشة التحميل
│       ├── SelectedWorks.tsx # الأعمال المختارة
│       ├── Explorations.tsx  # الاستكشافات
│       ├── Journal.tsx      # المدونة
│       ├── Stats.tsx        # الإحصائيات
│       ├── Footer.tsx       # التذييل
│       ├── DetailModal.tsx  # نافذة التفاصيل
│       └── ResumeModal.tsx  # نافذة السيرة الذاتية
├── assets/                 # الصور والملفات
├── vite.config.ts          # إعدادات Vite
├── tsconfig.json           # إعدادات TypeScript
└── package.json            # المكتبات والسكربتات
```

## 📄 الرخصة

جميع الحقوق محفوظة © 2026 Mohammed Almarzooq
