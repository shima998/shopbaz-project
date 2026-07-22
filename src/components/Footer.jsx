import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 bg-gradient-main rounded-xl flex items-center justify-center shadow-glow-sm group-hover:shadow-glow transition-all duration-300 group-hover:scale-110">
                <span className="text-white font-bold text-lg">ش</span>
              </div>
              <span className="text-xl font-bold text-white">شاپ‌باز</span>
            </Link>
            <p className="text-gray-400 leading-relaxed text-sm">
              شاپ‌باز بزرگترین فروشگاه آنلاین ایران با هزاران محصول متنوع و باکیفیت. همراه با ضمانت بازگشت کالا و ارسال سریع به سراسر کشور.
            </p>
            <div className="flex gap-3">
              {['📱', '💬', '📘', '📷'].map((icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-primary-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-glow-sm">
                  <span>{icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-5 relative inline-block">
              دسترسی سریع
              <span className="absolute -bottom-1 right-0 w-8 h-0.5 bg-gradient-main rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {['خانه', 'فروشگاه', 'محصولات ویژه', 'درباره ما', 'تماس'].map((item, i) => (
                <li key={i}>
                  <Link to={i === 0 ? '/' : i === 1 ? '/shop' : '#'} className="text-gray-400 hover:text-white transition-colors duration-300 text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-5 relative inline-block">
              دسته‌بندی‌ها
              <span className="absolute -bottom-1 right-0 w-8 h-0.5 bg-gradient-main rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {['الکترونیک', 'مد و پوشاک', 'خانه و آشپزخانه', 'ورزشی', 'کتاب و آموزشی'].map((item, i) => (
                <li key={i}>
                  <Link to="/shop" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-5 relative inline-block">
              اطلاعات تماس
              <span className="absolute -bottom-1 right-0 w-8 h-0.5 bg-gradient-main rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              {[
                { icon: '📍', text: 'تهران، خیابان ولیعصر، برج ایران' },
                { icon: '📞', text: '۰۲۱-۱۲۳۴۵۶۷۸' },
                { icon: '📧', text: 'info@shopbaz.ir' },
                { icon: '🕐', text: '۸ صبح تا ۱۰ شب - حتی روزهای تعطیل' },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                  <span className="mt-0.5">{item.icon}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-right">
            © {currentYear} شاپ‌باز. تمامی حقوق محفوظ است.
          </p>
          <div className="flex items-center gap-4">
            {['ویزا', 'مسترکارت', 'پی پال'].map((item, i) => (
              <span key={i} className="px-3 py-1.5 bg-white/5 rounded-lg text-xs text-gray-400 hover:bg-white/10 transition-colors">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
