import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartCount, selectCartItems, selectCartTotal, toggleCart, removeFromCart, updateQuantity } from '../redux/slices/cartSlice';
import { selectIsAuthenticated, selectIsAdmin, selectUser, logout } from '../redux/slices/authSlice';
import { setSearchQuery, applyFilters } from '../redux/slices/productSlice';
import { toggleMobileMenu, selectIsMobileMenuOpen } from '../redux/slices/uiSlice';

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = useSelector(selectCartCount);
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isAdmin = useSelector(selectIsAdmin);
  const user = useSelector(selectUser);
  const isMobileOpen = useSelector(selectIsMobileMenuOpen);
  const [scrolled, setScrolled] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchQuery(searchVal));
    dispatch(applyFilters());
    navigate('/shop');
  };

  const handleCartToggle = () => {
    setCartOpen(!cartOpen);
    dispatch(toggleCart());
  };

  const formatPrice = (p) => p.toLocaleString('fa-IR');

  const navLinks = [
    { name: 'خانه', path: '/' },
    { name: 'فروشگاه', path: '/shop' },
    { name: 'محصولات ویژه', path: '/shop?featured=true' },
    { name: 'درباره ما', path: '/about' },
    { name: 'تماس', path: '/contact' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <button
              className="md:hidden text-gray-700 hover:text-primary-600 transition-colors"
              onClick={() => dispatch(toggleMobileMenu())}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>

            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-gradient-main rounded-xl flex items-center justify-center shadow-glow-sm group-hover:shadow-glow transition-all duration-300 group-hover:scale-110">
                <span className="text-white font-bold text-lg">ش</span>
              </div>
              <span className="text-xl font-bold text-gradient hidden sm:block">شاپ‌باز</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.path}
                  className="px-4 py-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-300 font-medium text-sm relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-main transition-all duration-300 group-hover:w-3/4 rounded-full"></span>
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <form onSubmit={handleSearch} className="hidden lg:flex items-center relative">
                <input
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder="جستجو در محصولات..."
                  className="w-48 xl:w-56 pl-10 pr-4 py-2 rounded-full border-2 border-gray-200 focus:border-primary-400 bg-white/80 focus:bg-white outline-none text-sm transition-all duration-300 focus:w-64"
                />
                <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-500 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </form>

              <Link to={isAuthenticated ? '/dashboard' : '/login'} className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-all duration-300" title="حساب کاربری">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>

              <button
                onClick={handleCartToggle}
                className="relative flex items-center justify-center w-10 h-10 rounded-xl text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-main text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-scale-in">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 pb-4 space-y-1 bg-white/90 backdrop-blur-sm border-t border-gray-100">
            <form onSubmit={handleSearch} className="py-3 relative">
              <input type="text" value={searchVal} onChange={(e) => setSearchVal(e.target.value)} placeholder="جستجو..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-primary-400 outline-none text-sm" />
              <button type="submit" className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg></button>
            </form>
            {navLinks.map((link, i) => (
              <Link key={i} to={link.path} onClick={() => dispatch(toggleMobileMenu())} className="block px-4 py-2.5 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-all font-medium">{link.name}</Link>
            ))}
            <Link to={isAuthenticated ? '/dashboard' : '/login'} onClick={() => dispatch(toggleMobileMenu())} className="block px-4 py-2.5 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-all font-medium">حساب کاربری</Link>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-[60] transition-all duration-300 ${cartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={handleCartToggle}></div>
        <div className={`absolute top-0 left-0 h-full w-full max-w-md bg-white shadow-2xl transition-all duration-500 ${cartOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-800">سبد خرید</h2>
              <button onClick={handleCartToggle} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
                  <span className="text-6xl">🛒</span>
                  <p className="text-lg font-medium">سبد خرید خالی است</p>
                  <button onClick={handleCartToggle} className="px-6 py-2 bg-gradient-main text-white rounded-full text-sm font-medium hover:shadow-glow-sm transition-all">مشاهده محصولات</button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.key} className="flex gap-4 p-3 rounded-2xl bg-gray-50 hover:bg-primary-50 transition-all duration-300 group animate-slide-up">
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <Link to={`/product/${item.slug || item.id}`} onClick={handleCartToggle} className="text-sm font-bold text-gray-800 hover:text-primary-600 transition-colors line-clamp-2">{item.name}</Link>
                        <p className="text-xs text-gray-500 mt-0.5">{item.color && `رنگ: ${item.color}`}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <button onClick={() => dispatch(updateQuantity({ key: item.key, quantity: item.quantity - 1 }))} className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center text-sm hover:border-primary-400 transition-colors">−</button>
                            <span className="text-sm font-bold w-5 text-center">{item.quantity}</span>
                            <button onClick={() => dispatch(updateQuantity({ key: item.key, quantity: item.quantity + 1 }))} className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center text-sm hover:border-primary-400 transition-colors">+</button>
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-bold text-primary-600">{formatPrice(item.price * item.quantity)} <span className="text-xs">تومان</span></p>
                          </div>
                        </div>
                      </div>
                      <button onClick={() => dispatch(removeFromCart(item.key))} className="self-start text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-gray-100 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">جمع کل:</span>
                  <span className="text-xl font-bold text-gradient">{formatPrice(cartTotal)} <span className="text-sm">تومان</span></span>
                </div>
                <Link to="/checkout" onClick={handleCartToggle} className="block w-full py-3 bg-gradient-main text-white rounded-xl text-center font-bold hover:shadow-glow transition-all duration-300 hover:scale-[1.02]">
                  ثبت سفارش
                </Link>
                <Link to="/cart" onClick={handleCartToggle} className="block w-full py-2.5 border-2 border-primary-200 text-primary-700 rounded-xl text-center font-medium hover:bg-primary-50 transition-all duration-300">
                  مشاهده سبد خرید
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
