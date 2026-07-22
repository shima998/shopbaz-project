import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-400/20 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-primary-300/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-1/3 left-1/4 w-56 h-56 bg-secondary-300/20 rounded-full blur-2xl animate-float-delayed" style={{ animationDelay: '1s' }}></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(249,115,22,0.1),transparent_50%)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full shadow-sm border border-primary-100">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
              <span className="text-sm font-medium text-primary-700">بهترین فروشگاه آنلاین ایران</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight">
              <span className="text-gray-900">خرید آسان،</span>
              <br />
              <span className="text-gradient">لذت بی‌نظیر</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-lg">
              به شاپ‌باز خوش آمدید! هزاران محصول متنوع با بهترین قیمت و کیفیت، تنها با یک کلیک در دسترس شماست.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="group relative px-8 py-4 bg-gradient-main text-white rounded-2xl font-bold text-lg overflow-hidden shadow-lg hover:shadow-glow transition-all duration-500 hover:scale-105">
                <span className="relative z-10">همین حالا بخر</span>
                <div className="absolute inset-0 bg-gradient-dark opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Link>
              <Link to="/shop" className="px-8 py-4 border-2 border-gray-300 hover:border-primary-400 text-gray-700 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-105 hover:shadow-lg flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
                مشاهده محصولات
              </Link>
            </div>

            <div className="flex items-center gap-8 pt-4">
              {[
                { value: '۱۰۰۰+', label: 'محصول' },
                { value: '۵۰۰۰+', label: 'مشتری راضی' },
                { value: '۴.۹', label: 'امتیاز کاربران' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-2xl font-black text-gradient">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-slide-up stagger-2 hidden md:block">
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-main rounded-full blur-3xl opacity-30 animate-pulse-glow"></div>
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=90&fit=crop"
                    alt="Shopping"
                    className="w-80 h-80 object-cover rounded-3xl shadow-2xl transform -rotate-6 hover:rotate-0 transition-all duration-700 hover:scale-105"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 animate-float">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <span className="text-2xl">🛡️</span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">ضمانت بازگشت</p>
                        <p className="font-bold text-sm">۷ روز بدون دلیل</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 animate-float-delayed">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                        <span className="text-2xl">🚚</span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">ارسال سریع</p>
                        <p className="font-bold text-sm">۲۴ ساعته</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/50 to-transparent"></div>
    </section>
  );
}
