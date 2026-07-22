import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { showToast } from '../redux/slices/uiSlice';

export default function Contact() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    dispatch(showToast({ type: 'success', message: 'پیام شما با موفقیت ارسال شد!' }));
  };

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10 animate-slide-down">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Link to="/" className="hover:text-primary-600">خانه</Link><span>/</span>
            <span className="text-primary-600 font-medium">تماس با ما</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900">تماس با ما</h1>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 shadow-sm animate-slide-up">
              {sent ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><span className="text-4xl">✉️</span></div>
                  <h3 className="text-2xl font-bold text-gray-900">پیام شما ارسال شد!</h3>
                  <p className="text-gray-500 mt-2">در اسرع وقت با شما تماس خواهیم گرفت.</p>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-gray-800 mb-6">ارسال پیام</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">نام</label>
                        <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400" placeholder="نام شما" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">ایمیل</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400" placeholder="ایمیل شما" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">موضوع</label>
                      <input type="text" name="subject" value={form.subject} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400" placeholder="موضوع پیام" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">پیام</label>
                      <textarea name="message" value={form.message} onChange={handleChange} required rows="5" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 resize-none" placeholder="پیام خود را بنویسید..."></textarea>
                    </div>
                    <button type="submit" className="w-full py-3.5 bg-gradient-main text-white rounded-2xl font-bold text-lg hover:shadow-glow transition-all">ارسال پیام</button>
                  </form>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6 animate-slide-up stagger-2">
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-800 mb-4">اطلاعات تماس</h3>
              <div className="space-y-4">
                {[
                  { icon: '📍', label: 'آدرس', value: 'تهران، خیابان ولیعصر، برج ایران، طبقه ۱۲' },
                  { icon: '📞', label: 'تلفن', value: '۰۲۱-۱۲۳۴۵۶۷۸' },
                  { icon: '📧', label: 'ایمیل', value: 'info@shopbaz.ir' },
                  { icon: '🕐', label: 'ساعت کاری', value: 'شنبه تا پنجشنبه ۸ صبح تا ۱۰ شب' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span>{item.icon}</span>
                    <div><p className="text-sm text-gray-500">{item.label}</p><p className="font-bold text-gray-800">{item.value}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
