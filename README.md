<div align="center">
  <div style="background: linear-gradient(135deg, #f97316, #eab308); padding: 2px; border-radius: 20px;">
    <div style="background: white; border-radius: 18px; padding: 40px;">
      <h1 dir="rtl" style="font-size: 2.5em; margin: 0;">
        🛍️ شاپ‌باز | ShopBaz
      </h1>
      <p dir="rtl" style="font-size: 1.2em; color: #666;">
        فروشگاه آنلاین مدرن و حرفه‌ای
      </p>
    </div>
  </div>
</div>

<br>

<p dir="rtl" align="center">
  <img src="https://img.shields.io/badge/React-19.2.8-61DAFB?logo=react&logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/Vite-8.1.5-646CFF?logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Redux_Toolkit-2.12.0-764ABC?logo=redux&logoColor=white" alt="Redux Toolkit">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/React_Router-7.18.1-CA4245?logo=reactrouter&logoColor=white" alt="React Router">
</p>

---

## 📋 فهرست مطالب

- [معرفی](#معرفی)
- [ویژگی‌ها](#ویژگی‌ها)
- [تکنولوژی‌ها](#تکنولوژی‌ها)
- [راه‌اندازی](#راه‌اندازی)
- [ساختار پروژه](#ساختارپروژه)
- [حساب‌های آزمایشی](#حساب‌هایآزمایشی)
- [تصاویر](#تصاویر)

---

## 🎯 معرفی

<p dir="rtl">
<b>شاپ‌باز</b> یک پلتفرم خرید آنلاین کامل و حرفه‌ای است که با استفاده از جدیدترین تکنولوژی‌های وب ساخته شده. این پروژه شامل تمام ویژگی‌های یک فروشگاه مدرن از جمله سبد خرید هوشمند، فیلتر و جستجوی پیشرفته، احراز هویت کاربران، داشبورد مدیریت و صفحات محصول داینامیک می‌باشد.
</p>

<p dir="rtl">
این پروژه با تم رنگی نارنجی و زرد طراحی شده و کاملاً واکنش‌گرا (Responsive) است. تمام بخش‌های آن دارای انیمیشن‌های روان و افکت‌های بصری جذاب هستند.
</p>

---

## ✨ ویژگی‌ها

- **🎨 طراحی لاکچری و حرفه‌ای** با تم نارنجی-زرد و گرادیان‌های چشمگیر
- **🛒 سبد خرید هوشمند** با مدیریت state پیشرفته با Redux Toolkit
- **🔍 جستجوی پیشرفته** با قابلیت فیلتر بر اساس دسته‌بندی، قیمت و مرتب‌سازی
- **⭐ انیمیشن‌های سراسری** شامل hover، float، slide-up، scale-in و pulse-glow
- **👤 احراز هویت کاربران** با سیستم ورود و ثبت‌نام
- **📊 داشبورد مدیریت** برای مدیریت محصولات، سفارشات و کاربران
- **📱 واکنش‌گرایی کامل** (Responsive) برای تمام دستگاه‌ها
- **🖼️ گالری تصاویر** با قابلیت بزرگنمایی در صفحه محصول
- **💾 ذخیره‌سازی خودکار** سبد خرید در localStorage
- **🎯 صفحه ۴۰۴** سفارشی با طراحی جذاب
- **📦 ۱۸ محصول متنوع** با تصاویر با کیفیت

---

## 🛠️ تکنولوژی‌ها

| تکنولوژی | نسخه | کاربرد |
|----------|------|--------|
| **React** | 19.2.8 | کتابخانه اصلی فرانت‌اند |
| **Vite** | 8.1.5 | ابزار بیلد و توسعه |
| **Redux Toolkit** | 2.12.0 | مدیریت state پیشرفته |
| **React Router** | 7.18.1 | مسیریابی و ناوبری |
| **Tailwind CSS** | 4 | استایل‌دهی و طراحی |
| **React Redux** | 9.3.0 | اتصال React به Redux |

---

## 🚀 راه‌اندازی

### پیش‌نیازها

- Node.js نسخه ۱۸ یا بالاتر
- npm یا yarn

### نصب و اجرا

```bash
# کلون کردن پروژه
git clone https://github.com/your-username/shopbaz.git

# ورود به پوشه پروژه
cd shopbaz

# نصب وابستگی‌ها
npm install

# اجرا در حالت توسعه
npm run dev

# ساخت نسخه نهایی
npm run build
```

پروژه روی آدرس `http://localhost:5173` در دسترس خواهد بود.

---

## 📁 ساختار پروژه

```
shopbaz/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/          # کامپوننت‌های قابل استفاده مجدد
│   │   ├── Header.jsx       # هدر با نوار جستجو و سبد خرید
│   │   ├── Footer.jsx       # فوتر با لینک‌ها و اطلاعات تماس
│   │   ├── ProductCard.jsx  # کارت محصول با انیمیشن hover
│   │   ├── HeroSection.jsx  # بخش قهرمان صفحه اصلی
│   │   ├── Toast.jsx        # نوتیفیکیشن‌های موقتی
│   │   ├── Loading.jsx      # کامپوننت بارگذاری
│   │   ├── ProtectedRoute.jsx  # مسیر محافظت شده
│   │   └── AdminRoute.jsx   # مسیر مخصوص ادمین
│   ├── pages/               # صفحات پروژه
│   │   ├── Home.jsx         # صفحه اصلی
│   │   ├── Shop.jsx         # فروشگاه با فیلتر
│   │   ├── ProductDetail.jsx # جزئیات محصول
│   │   ├── Cart.jsx         # سبد خرید
│   │   ├── Checkout.jsx     # تسویه حساب
│   │   ├── Login.jsx        # ورود
│   │   ├── Register.jsx     # ثبت نام
│   │   ├── Dashboard.jsx    # داشبورد کاربری
│   │   ├── AdminProducts.jsx  # مدیریت محصولات
│   │   ├── AdminOrders.jsx  # مدیریت سفارشات
│   │   ├── AdminUsers.jsx   # مدیریت کاربران
│   │   ├── About.jsx        # درباره ما
│   │   ├── Contact.jsx      # تماس با ما
│   │   └── NotFound.jsx     # صفحه ۴۰۴
│   ├── redux/               # مدیریت state
│   │   ├── store.js         # تنظیمات Redux store
│   │   └── slices/          # Slice های Redux
│   │       ├── cartSlice.js
│   │       ├── productSlice.js
│   │       ├── authSlice.js
│   │       └── uiSlice.js
│   ├── data/
│   │   └── products.js      # داده‌های محصولات
│   ├── App.jsx              # کامپوننت اصلی با مسیریاب
│   ├── main.jsx             # نقطه ورود
│   └── index.css            # استایل‌های سراسری و انیمیشن‌ها
├── index.html
├── vite.config.js
├── tailwind.config.js
├── package.json
├── .gitignore
└── README.md
```

---

## 👤 حساب‌های آزمایشی

### حساب ادمین

| فیلد | مقدار |
|------|-------|
| **ایمیل** | `admin@shopbaz.ir` |
| **رمز عبور** | `123456` |
| **دسترسی** | پنل مدیریت کامل |

### حساب کاربر عادی

<p dir="rtl">
برای ورود به عنوان کاربر عادی، کافیست در صفحه ثبت‌نام یک حساب جدید بسازید.
</p>

---

## 🖼️ تصاویر

<p dir="rtl">
تمامی تصاویر محصولات از <a href="https://unsplash.com">Unsplash</a> با کیفیت بالا (۸۰۰×۸۰۰) استفاده شده‌اند.
</p>

---

<p dir="rtl" align="center">
  ساخته شده با ❤️ 
</p>


(About the Developer) درباره توسعه‌دهنده 👩‍💻

من شیما هستم، یک برنامه‌نویس فرانت‌اِند که عاشق خلق تجربه‌های بصری و تعاملی در وب است. تمرکز من بر روی استفاده از آخرین تکنولوژی‌های دنیای جاوااسکریپت برای ساخت اپلیکیشن‌های سریع و کاربرپسند است.

📫 ارتباط با من:

GitHub: https://github.com/shima998 LinkedIn: https://www.linkedin.com/in/shima-r998/

⭐ اگر این پروژه رو دوست داشتی، حتماً یک ستاره (Star)برای من در گیت‌هاب بذار! خیلی خوشحال میشم.