import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { selectUser, selectIsAdmin, logout } from '../redux/slices/authSlice';
import { showToast } from '../redux/slices/uiSlice';

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const isAdmin = useSelector(selectIsAdmin);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(showToast({ type: 'info', message: 'از حساب خود خارج شدید' }));
    navigate('/');
  };

  if (!user) return null;

  const stats = [
    { label: 'سفارش‌های فعال', value: '۲', icon: '📦', color: 'bg-blue-50 text-blue-600' },
    { label: 'سفارش‌های تحویل شده', value: '۱۵', icon: '✅', color: 'bg-green-50 text-green-600' },
    { label: 'کل هزینه', value: '۱۲,۴۵۰,۰۰۰', icon: '💰', color: 'bg-primary-50 text-primary-600' },
    { label: 'امتیاز', value: '۴۵۰', icon: '⭐', color: 'bg-yellow-50 text-yellow-600' },
  ];

  const recentOrders = [
    { id: 'SHOP-001', date: '۱۴۰۵/۰۴/۲۰', total: '۲,۸۵۰,۰۰۰', status: 'در حال پردازش' },
    { id: 'SHOP-002', date: '۱۴۰۵/۰۴/۱۸', total: '۶,۸۰۰,۰۰۰', status: 'تحویل شده' },
  ];

  const statusColors = { 'در حال پردازش': 'bg-yellow-100 text-yellow-700', 'تحویل شده': 'bg-green-100 text-green-700', 'لغو شده': 'bg-red-100 text-red-700' };

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8 animate-slide-down">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Link to="/" className="hover:text-primary-600 transition-colors">خانه</Link>
            <span>/</span>
            <span className="text-primary-600 font-medium">داشبورد</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900">خوش آمدید، {user.name} 👋</h1>
              <p className="text-gray-500 mt-1">{user.email}</p>
            </div>
            <div className="flex gap-3">
              {isAdmin && <Link to="/admin/products" className="px-5 py-2.5 bg-primary-600 text-white rounded-xl text-sm font-bold hover:bg-primary-700 transition-all">پنل مدیریت</Link>}
              <button onClick={handleLogout} className="px-5 py-2.5 border-2 border-red-200 text-red-500 rounded-xl text-sm font-bold hover:bg-red-50 transition-all">خروج</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-xl mb-3`}>{stat.icon}</div>
              <p className="text-2xl font-black text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-6 shadow-sm animate-slide-up">
            <h2 className="text-xl font-bold text-gray-800 mb-5">سفارش‌های اخیر</h2>
            {recentOrders.length > 0 ? (
              <div className="space-y-4">
                {recentOrders.map((order, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-primary-50 transition-colors">
                    <div>
                      <p className="font-bold text-gray-800">{order.id}</p>
                      <p className="text-xs text-gray-500">{order.date}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-gray-800">{order.total} تومان</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>{order.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-center py-8">هیچ سفارشی ثبت نشده است</p>
            )}
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm animate-slide-up stagger-2">
            <h2 className="text-xl font-bold text-gray-800 mb-5">اطلاعات حساب</h2>
            <div className="space-y-4">
              <div className="flex justify-between p-3 bg-gray-50 rounded-xl"><span className="text-gray-600">نام</span><span className="font-bold">{user.name}</span></div>
              <div className="flex justify-between p-3 bg-gray-50 rounded-xl"><span className="text-gray-600">ایمیل</span><span className="font-bold">{user.email}</span></div>
              <div className="flex justify-between p-3 bg-gray-50 rounded-xl"><span className="text-gray-600">تلفن</span><span className="font-bold">{user.phone || 'ثبت نشده'}</span></div>
              <div className="flex justify-between p-3 bg-gray-50 rounded-xl"><span className="text-gray-600">نقش</span><span className={`font-bold ${isAdmin ? 'text-primary-600' : 'text-gray-600'}`}>{isAdmin ? 'مدیر فروشگاه' : 'کاربر'}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
