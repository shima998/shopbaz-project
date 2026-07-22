import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { setProducts, applyFilters } from '../redux/slices/productSlice';
import { products as allProducts, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import HeroSection from '../components/HeroSection';

export default function Home() {
  const dispatch = useDispatch();
  const featured = useSelector((s) => s.products.items.filter(p => p.featured));

  useEffect(() => {
    if (allProducts.length > 0 && featured.length === 0) {
      dispatch(setProducts(allProducts));
      dispatch(applyFilters());
    }
  }, [dispatch, featured.length]);

  const formatPrice = (p) => p.toLocaleString('fa-IR');

  return (
    <div>
      <HeroSection />

      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/30 to-transparent pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-medium text-sm">دسته‌بندی محصولات</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">خرید از بهترین دسته‌ها</h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto">همه محصولات در دسته‌بندی‌های مختلف برای راحتی خرید شما</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.slug}`}
                className="group relative bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-slide-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-main rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                <div className="text-4xl mb-3 transform group-hover:scale-125 transition-transform duration-500">{cat.icon}</div>
                <h3 className="font-bold text-gray-800 text-sm group-hover:text-primary-600 transition-colors duration-300">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-50/30 via-white to-secondary-50/30 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-primary-600 font-medium text-sm">محصولات ویژه</span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">پیشنهاد شاپ‌باز</h2>
            </div>
            <Link to="/shop" className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-bold transition-colors group">
              مشاهده همه
              <span className="transform group-hover:translate-x-1 transition-transform">←</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.slice(0, 8).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative bg-gradient-main rounded-3xl overflow-hidden p-8 md:p-16">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-white/5 rounded-full blur-xl"></div>
            </div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-right">
                <h2 className="text-3xl md:text-4xl font-black text-white mb-3">تا ۴۰٪ تخفیف ویژه!</h2>
                <p className="text-white/80 text-lg">فقط برای مدت محدود - بهترین محصولات با کمترین قیمت</p>
              </div>
              <Link to="/shop" className="group px-10 py-4 bg-white text-primary-600 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 whitespace-nowrap">
                مشاهده تخفیف‌ها
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-medium text-sm">چرا شاپ‌باز؟</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">تجربه خریدی متفاوت</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🚚', title: 'ارسال سریع', desc: 'ارسال به سراسر کشور در کمتر از ۲۴ ساعت' },
              { icon: '🛡️', title: 'ضمانت بازگشت', desc: '۷ روز ضمانت بازگشت کالا بدون دلیل' },
              { icon: '💎', title: 'بهترین قیمت', desc: 'تضمین بهترین قیمت در بازار ایران' },
              { icon: '🔒', title: 'پرداخت امن', desc: 'درگاه پرداخت امن با گواهی SSL' },
              { icon: '🎧', title: 'پشتیبانی ۲۴/۷', desc: 'تیم پشتیبانی آماده پاسخگویی در هر ساعت' },
              { icon: '⭐', title: 'محصولات اورجینال', desc: 'کالاهای اصل با ضمانت اصالت کالا' },
            ].map((item, i) => (
              <div key={i} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-slide-up text-center" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-4xl mb-4 transform group-hover:scale-125 transition-transform duration-500">{item.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
