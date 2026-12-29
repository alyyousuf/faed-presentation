# فائض

عرض شرائح عربي تفاعلي مبني باستخدام React وVite.

## التشغيل والبناء

يتطلب Node.js 22 أو أحدث:

```bash
npm ci
npm run dev
npm run build
```

ينتج البناء ملفات الموقع الجاهزة للنشر داخل `dist/`.

## النشر على GitHub Pages

1. ارفع المشروع إلى مستودع GitHub على فرع `main` أو `master`.
2. اختر **GitHub Actions** كمصدر النشر من **Settings → Pages** إذا لم يكن مفعّلاً.
3. سيبني سير العمل `.github/workflows/github-pages.yml` الموقع وينشره تلقائياً مع كل تحديث.

## النشر على Cloudflare Pages

1. في **Cloudflare → Workers & Pages** اختر **Create application → Pages → Connect to Git**، ثم اختر مستودع `alyyousuf/faed-presentation`.
2. اختر فرع `main`، وأمر البناء `npm run build` ومجلد الإخراج `dist`.
3. اسم مشروع Pages المقترح هو `faed-presentation`، كما هو محدد في `wrangler.toml`. لا توجد أسرار أو متغيرات بناء مطلوبة.
