import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectCartTotal, removeFromCart, updateQuantity, clearCart } from '../redux/slices/cartSlice';

export default function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);

  const formatPrice = (p) => p.toLocaleString('fa-IR');

  if (cartItems.length === 0) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="text-8xl">🛒</span>
          <h2 className="text-2xl font-bold text-gray-800 mt-4">سبد خرید شما خالی است</h2>
          <p className="text-gray-500 mt-2">محصولی به سبد خرید اضافه نکرده‌اید</p>
          <Link to="/shop" className="inline-block mt-6 px-8 py-3 bg-gradient-main text-white rounded-xl font-bold hover:shadow-glow-sm transition-all">مشاهده فروشگاه</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-8 animate-slide-down">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <Link to="/" className="hover:text-primary-600 transition-colors">خانه</Link>
              <span>/</span>
              <span className="text-primary-600 font-medium">سبد خرید</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-gray-900">سبد خرید</h1>
            <p className="text-gray-500 mt-1">{cartItems.length} محصول در سبد خرید</p>
          </div>
          <button onClick={() => dispatch(clearCart())} className="px-5 py-2.5 border-2 border-red-200 text-red-500 rounded-xl text-sm font-bold hover:bg-red-50 transition-all duration-300">
            حذف همه
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item, i) => (
              <div key={item.key} className="bg-white rounded-3xl p-5 shadow-sm hover:shadow-md transition-all duration-300 animate-slide-up flex gap-5" style={{ animationDelay: `${i * 0.1}s` }}>
                <Link to={`/product/${item.slug || item.id}`} className="w-28 h-28 rounded-2xl overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.slug || item.id}`} className="text-lg font-bold text-gray-800 hover:text-primary-600 transition-colors">{item.name}</Link>
                  {item.color && <p className="text-sm text-gray-500 mt-0.5">رنگ: {item.color}</p>}
                  <p className="text-lg font-bold text-gradient mt-1">{formatPrice(item.price * item.quantity)} <span className="text-xs text-gray-400">تومان</span></p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                      <button onClick={() => dispatch(updateQuantity({ key: item.key, quantity: item.quantity - 1 }))} className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors font-bold">−</button>
                      <span className="w-12 text-center font-bold">{item.quantity}</span>
                      <button onClick={() => dispatch(updateQuantity({ key: item.key, quantity: item.quantity + 1 }))} className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors font-bold">+</button>
                    </div>
                    <button onClick={() => dispatch(removeFromCart(item.key))} className="text-gray-400 hover:text-red-500 transition-colors p-2">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="animate-slide-up stagger-2">
            <div className="bg-white rounded-3xl p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold text-gray-800 mb-6">خلاصه سفارش</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>تعداد محصولات</span>
                  <span className="font-bold">{cartItems.reduce((s, i) => s + i.quantity, 0)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>جمع جزء</span>
                  <span className="font-bold">{formatPrice(cartTotal)} تومان</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>هزینه ارسال</span>
                  <span className="font-bold text-green-600">رایگان</span>
                </div>
                <div className="border-t border-gray-100 pt-4 flex justify-between">
                  <span className="text-lg font-bold text-gray-800">جمع کل</span>
                  <span className="text-xl font-black text-gradient">{formatPrice(cartTotal)} <span className="text-sm text-gray-400">تومان</span></span>
                </div>
              </div>
              <Link to="/checkout" className="block w-full mt-6 py-3.5 bg-gradient-main text-white rounded-2xl text-center font-bold text-lg hover:shadow-glow transition-all duration-300 hover:scale-[1.02]">
                ثبت سفارش
              </Link>
              <Link to="/shop" className="block w-full mt-3 py-3 text-center text-primary-600 font-bold hover:text-primary-700 transition-colors">
                ادامه خرید
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
