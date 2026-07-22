import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AdminOrders() {
  const [filter, setFilter] = useState('all');
  const orders = [
    { id: 'SHOP-001', customer: 'علی محمدی', date: '۱۴۰۵/۰۴/۲۰', total: '۲,۸۵۰,۰۰۰', items: 3, status: 'در حال پردازش' },
    { id: 'SHOP-002', customer: 'مریم احمدی', date: '۱۴۰۵/۰۴/۱۹', total: '۶,۸۰۰,۰۰۰', items: 2, status: 'تحویل شده' },
    { id: 'SHOP-003', customer: 'حسین رضایی', date: '۱۴۰۵/۰۴/۱۸', total: '۱۵,۲۰۰,۰۰۰', items: 5, status: 'در حال ارسال' },
    { id: 'SHOP-004', customer: 'زهرا کریمی', date: '۱۴۰۵/۰۴/۱۷', total: '۳,۴۵۰,۰۰۰', items: 1, status: 'لغو شده' },
    { id: 'SHOP-005', customer: 'امیر حسینی', date: '۱۴۰۵/۰۴/۱۶', total: '۹,۸۰۰,۰۰۰', items: 4, status: 'تحویل شده' },
  ];

  const statusColors = {
    'در حال پردازش': 'bg-yellow-100 text-yellow-700',
    'تحویل شده': 'bg-green-100 text-green-700',
    'در حال ارسال': 'bg-blue-100 text-blue-700',
    'لغو شده': 'bg-red-100 text-red-700',
  };

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-slide-down">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <Link to="/" className="hover:text-primary-600">خانه</Link><span>/</span>
              <Link to="/dashboard" className="hover:text-primary-600">داشبورد</Link><span>/</span>
              <span className="text-primary-600 font-medium">مدیریت سفارشات</span>
            </div>
            <h1 className="text-3xl font-black text-gray-900">مدیریت سفارشات</h1>
            <p className="text-gray-500">{filtered.length} سفارش</p>
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="px-4 py-2.5 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 bg-white">
            <option value="all">همه سفارشات</option>
            <option value="در حال پردازش">در حال پردازش</option>
            <option value="در حال ارسال">در حال ارسال</option>
            <option value="تحویل شده">تحویل شده</option>
            <option value="لغو شده">لغو شده</option>
          </select>
        </div>

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden animate-scale-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">کد سفارش</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">مشتری</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">تاریخ</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">محصولات</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">مبلغ</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">وضعیت</th>
                  <th className="text-left px-6 py-4 text-sm font-bold text-gray-600">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order, i) => (
                  <tr key={i} className="border-t border-gray-100 hover:bg-primary-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-800">{order.id}</td>
                    <td className="px-6 py-4 text-gray-600">{order.customer}</td>
                    <td className="px-6 py-4 text-gray-600">{order.date}</td>
                    <td className="px-6 py-4 text-gray-600">{order.items}</td>
                    <td className="px-6 py-4 font-bold text-primary-600">{order.total} تومان</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[order.status]}`}>{order.status}</span>
                    </td>
                    <td className="px-6 py-4 text-left">
                      <button className="px-3 py-1.5 bg-primary-50 text-primary-600 rounded-lg text-xs font-bold hover:bg-primary-100 transition-colors">جزئیات</button>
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
