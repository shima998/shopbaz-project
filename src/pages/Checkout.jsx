import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { selectCartItems, selectCartTotal, clearCart } from '../redux/slices/cartSlice';
import { showToast } from '../redux/slices/uiSlice';

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '' });
  const [submitted, setSubmitted] = useState(false);

  const formatPrice = (p) => p.toLocaleString('fa-IR');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) return;
    setSubmitted(true);
    dispatch(showToast({ type: 'success', message: 'سفارش شما با موفقیت ثبت شد!' }));
    dispatch(clearCart());
    setTimeout(() => navigate('/'), 3000);
  };

  if (cartItems.length === 0 && !submitted) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl">🛒</span>
          <h2 className="text-2xl font-bold text-gray-800 mt-4">سبد خرید خالی است</h2>
          <Link to="/shop" className="inline-block mt-6 px-8 py-3 bg-gradient-main text-white rounded-xl font-bold hover:shadow-glow-sm transition-all">مشاهده فروشگاه</Link>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md animate-scale-in">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl">✅</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900">سفارش شما ثبت شد!</h2>
          <p className="text-gray-500 mt-3">از خرید شما متشکریم. سفارش شما در حال پردازش است و به زودی ارسال خواهد شد.</p>
          <p className="text-gray-400 text-sm mt-2">کد پیگیری: SHOP-{Math.random().toString(36).substring(2, 8).toUpperCase()}</p>
          <Link to="/" className="inline-block mt-8 px-8 py-3 bg-gradient-main text-white rounded-xl font-bold hover:shadow-glow-sm transition-all">بازگشت به خانه</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8 animate-slide-down">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Link to="/" className="hover:text-primary-600 transition-colors">خانه</Link>
            <span>/</span>
            <Link to="/cart" className="hover:text-primary-600 transition-colors">سبد خرید</Link>
            <span>/</span>
            <span className="text-primary-600 font-medium">تسویه حساب</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900">تسویه حساب</h1>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm animate-slide-up">
              <h2 className="text-xl font-bold text-gray-800 mb-6">اطلاعات ارسال</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">نام و نام خانوادگی</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 transition-colors" placeholder="مثال: علی محمدی" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">شماره تماس</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 transition-colors" placeholder="۰۹۱۲۱۲۳۴۵۶۷" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">شهر</label>
                  <input type="text" name="city" value={form.city} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 transition-colors" placeholder="تهران" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">آدرس کامل</label>
                  <textarea name="address" value={form.address} onChange={handleChange} required rows="3" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 transition-colors resize-none" placeholder="آدرس خود را وارد کنید"></textarea>
                </div>
                <button type="submit" className="w-full py-3.5 bg-gradient-main text-white rounded-2xl font-bold text-lg hover:shadow-glow transition-all duration-300 hover:scale-[1.02]">
                  تکمیل سفارش
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-6 shadow-sm sticky top-24 animate-slide-up stagger-2">
              <h2 className="text-xl font-bold text-gray-800 mb-6">مرور سفارش</h2>
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.key} className="flex gap-3">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-800 line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-500">تعداد: {item.quantity}</p>
                      <p className="text-sm font-bold text-primary-600">{formatPrice(item.price * item.quantity)} تومان</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 mt-6 pt-5 space-y-3">
                <div className="flex justify-between text-gray-600 text-sm"><span>جمع جزء</span><span className="font-bold">{formatPrice(cartTotal)} تومان</span></div>
                <div className="flex justify-between text-gray-600 text-sm"><span>ارسال</span><span className="font-bold text-green-600">رایگان</span></div>
                <div className="border-t border-gray-100 pt-3 flex justify-between">
                  <span className="font-bold text-gray-800">جمع کل</span>
                  <span className="font-black text-xl text-gradient">{formatPrice(cartTotal)} <span className="text-xs">تومان</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
