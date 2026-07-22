import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10 animate-slide-down">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Link to="/" className="hover:text-primary-600">خانه</Link><span>/</span>
            <span className="text-primary-600 font-medium">درباره ما</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900">درباره شاپ‌باز</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="animate-slide-up">
            <h2 className="text-2xl font-black text-gray-900 mb-4">داستان ما</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              شاپ‌باز در سال ۱۴۰۰ با هدف ایجاد بهترین تجربه خرید آنلاین در ایران شروع به کار کرد. ما معتقدیم خرید آنلاین باید آسان، سریع و لذت‌بخش باشد.
            </p>
            <p className="text-gray-600 leading-relaxed">
              امروز با هزاران محصول متنوع و هزاران مشتری راضی، یکی از معتبرترین فروشگاه‌های آنلاین ایران هستیم.
            </p>
          </div>
          <div className="relative animate-slide-up stagger-2">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-xl">
              <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=90&fit=crop" alt="درباره ما" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
          {[
            { value: '۱۳۹۹', label: 'سال تاسیس' },
            { value: '۵۰۰۰+', label: 'مشتری راضی' },
            { value: '۱۰۰۰+', label: 'محصول متنوع' },
          ].map((stat, i) => (
            <div key={i} className="text-center bg-white rounded-3xl p-8 shadow-sm animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <p className="text-4xl font-black text-gradient">{stat.value}</p>
              <p className="text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-sm animate-slide-up">
            <h3 className="text-xl font-bold text-gray-900 mb-4">ماموریت ما</h3>
            <p className="text-gray-600 leading-relaxed">ارائه بهترین محصولات با کیفیت بالا و قیمت مناسب به همراه تجربه خریدی لذت‌بخش و بی‌دغدغه برای همه هموطنان عزیز.</p>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-sm animate-slide-up stagger-2">
            <h3 className="text-xl font-bold text-gray-900 mb-4">چشم‌انداز ما</h3>
            <p className="text-gray-600 leading-relaxed">تبدیل شدن به بزرگترین و معتبرترین پلتفرم خرید آنلاین در ایران و منطقه، با تمرکز بر رضایت مشتری و نوآوری مداوم.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
