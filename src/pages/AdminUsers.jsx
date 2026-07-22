import { useState } from 'react';
import { Link } from 'react-router-dom';

const users = [
  { id: 1, name: 'مدیر فروشگاه', email: 'admin@shopbaz.ir', phone: '۰۹۱۲۱۱۱۱۱۱۱', role: 'مدیر', status: 'فعال', orders: 45, joined: '۱۴۰۲/۰۱/۰۱' },
  { id: 2, name: 'علی محمدی', email: 'ali@example.com', phone: '۰۹۱۲۱۲۳۴۵۶۷', role: 'کاربر', status: 'فعال', orders: 12, joined: '۱۴۰۴/۰۳/۱۵' },
  { id: 3, name: 'مریم احمدی', email: 'maryam@example.com', phone: '۰۹۳۵۵۵۵۵۵۵', role: 'کاربر', status: 'فعال', orders: 8, joined: '۱۴۰۴/۰۴/۲۰' },
  { id: 4, name: 'حسین رضایی', email: 'hossein@example.com', phone: '۰۹۱۹۹۹۹۹۹۹', role: 'کاربر', status: 'غیرفعال', orders: 3, joined: '۱۴۰۴/۰۵/۰۱' },
  { id: 5, name: 'سارا محمدی', email: 'sara@example.com', phone: '۰۹۳۰۳۰۳۰۳۰', role: 'کاربر', status: 'فعال', orders: 25, joined: '۱۴۰۳/۱۱/۱۰' },
];

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  const filtered = users.filter(u => u.name.includes(search) || u.email.includes(search) || u.phone.includes(search));

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-slide-down">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <Link to="/" className="hover:text-primary-600">خانه</Link><span>/</span>
              <Link to="/dashboard" className="hover:text-primary-600">داشبورد</Link><span>/</span>
              <span className="text-primary-600 font-medium">مدیریت کاربران</span>
            </div>
            <h1 className="text-3xl font-black text-gray-900">مدیریت کاربران</h1>
            <p className="text-gray-500">{filtered.length} کاربر</p>
          </div>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="جستجوی کاربر..." className="px-4 py-2.5 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 w-full sm:w-64" />
        </div>

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden animate-scale-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">نام</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">ایمیل</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">تلفن</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">نقش</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">وضعیت</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">سفارشات</th>
                  <th className="text-left px-6 py-4 text-sm font-bold text-gray-600">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user, i) => (
                  <tr key={user.id} className="border-t border-gray-100 hover:bg-primary-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-main rounded-xl flex items-center justify-center text-white font-bold text-sm">{user.name[0]}</div>
                        <span className="font-bold text-gray-800">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{user.email}</td>
                    <td className="px-6 py-4 text-gray-600">{user.phone}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${user.role === 'مدیر' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}>{user.role}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${user.status === 'فعال' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{user.status}</span>
                    </td>
                    <td className="px-6 py-4 font-bold">{user.orders}</td>
                    <td className="px-6 py-4 text-left">
                      <button className="px-3 py-1.5 bg-primary-50 text-primary-600 rounded-lg text-xs font-bold hover:bg-primary-100 transition-colors">ویرایش</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
