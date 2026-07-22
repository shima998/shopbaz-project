import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerStart, registerSuccess, registerFailure, selectAuthLoading, selectAuthError, clearError } from '../redux/slices/authSlice';
import { showToast } from '../redux/slices/uiSlice';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      dispatch(registerFailure('لطفا تمام فیلدهای ضروری را پر کنید'));
      return;
    }
    if (form.password !== form.confirmPassword) {
      dispatch(registerFailure('رمز عبور و تکرار آن مطابقت ندارند'));
      return;
    }
    dispatch(registerStart());
    setTimeout(() => {
      dispatch(registerSuccess({ id: Date.now(), name: form.name, email: form.email, phone: form.phone, isAdmin: false }));
      dispatch(showToast({ type: 'success', message: 'حساب شما با موفقیت ایجاد شد!' }));
      navigate('/');
    }, 1000);
  };

  return (
    <div className="pt-24 min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-72 h-72 bg-secondary-400/20 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl animate-float"></div>
      </div>
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl animate-scale-in">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-main rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow-sm">
              <span className="text-white text-2xl font-bold">ش</span>
            </div>
            <h1 className="text-2xl font-black text-gray-900">ثبت نام در شاپ‌باز</h1>
            <p className="text-gray-500 mt-2">ایجاد حساب کاربری جدید</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-center gap-2">
              <span>⚠️</span> {error}
              <button onClick={() => dispatch(clearError())} className="mr-auto">✕</button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">نام و نام خانوادگی</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 transition-colors" placeholder="علی محمدی" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">ایمیل</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 transition-colors" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">شماره تماس</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 transition-colors" placeholder="۰۹۱۲۱۲۳۴۵۶۷" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">رمز عبور</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 transition-colors" placeholder="••••••••" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">تکرار رمز عبور</label>
              <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 transition-colors" placeholder="••••••••" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3.5 bg-gradient-main text-white rounded-2xl font-bold text-lg hover:shadow-glow transition-all duration-300 disabled:opacity-70">
              {loading ? 'در حال ثبت نام...' : 'ثبت نام'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">قبلاً ثبت نام کرده‌اید؟ <Link to="/login" className="text-primary-600 font-bold hover:text-primary-700 transition-colors">ورود</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
