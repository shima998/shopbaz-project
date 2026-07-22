import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure, selectAuthLoading, selectAuthError, clearError } from '../redux/slices/authSlice';
import { showToast } from '../redux/slices/uiSlice';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginStart());
    setTimeout(() => {
      if (form.email === 'admin@shopbaz.ir' && form.password === '123456') {
        dispatch(loginSuccess({ id: 1, name: 'مدیر فروشگاه', email: form.email, phone: '۰۹۱۲۱۱۱۱۱۱۱', isAdmin: true }));
        dispatch(showToast({ type: 'success', message: 'خوش آمدید مدیر!' }));
        navigate('/dashboard');
      } else if (form.email && form.password) {
        dispatch(loginSuccess({ id: 2, name: 'کاربر شاپ‌باز', email: form.email, phone: '', isAdmin: false }));
        dispatch(showToast({ type: 'success', message: 'با موفقیت وارد شدید!' }));
        navigate('/');
      } else {
        dispatch(loginFailure('لطفا اطلاعات را وارد کنید'));
      }
    }, 1000);
  };

  return (
    <div className="pt-24 min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-400/20 rounded-full blur-3xl animate-float-delayed"></div>
      </div>
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl animate-scale-in">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-main rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow-sm">
              <span className="text-white text-2xl font-bold">ش</span>
            </div>
            <h1 className="text-2xl font-black text-gray-900">ورود به شاپ‌باز</h1>
            <p className="text-gray-500 mt-2">خوش آمدید! لطفا وارد شوید</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-center gap-2">
              <span>⚠️</span> {error}
              <button onClick={() => dispatch(clearError())} className="mr-auto">✕</button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">ایمیل</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 transition-colors" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">رمز عبور</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 transition-colors" placeholder="••••••••" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3.5 bg-gradient-main text-white rounded-2xl font-bold text-lg hover:shadow-glow transition-all duration-300 disabled:opacity-70">
              {loading ? 'در حال ورود...' : 'ورود'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">حساب کاربری ندارید؟ <Link to="/register" className="text-primary-600 font-bold hover:text-primary-700 transition-colors">ثبت نام</Link></p>
          </div>

          <div className="mt-6 p-4 bg-primary-50 rounded-2xl border border-primary-100">
            <p className="text-xs text-primary-700 font-bold mb-2">حساب آزمایشی ادمین:</p>
            <p className="text-xs text-primary-600">ایمیل: admin@shopbaz.ir</p>
            <p className="text-xs text-primary-600">رمز: 123456</p>
          </div>
        </div>
      </div>
    </div>
  );
}
