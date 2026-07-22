import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products as allProducts } from '../data/products';

export default function AdminProducts() {
  const [search, setSearch] = useState('');
  const filtered = allProducts.filter(p => p.name.includes(search) || p.category.includes(search));
  const formatPrice = (p) => p.toLocaleString('fa-IR');

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-slide-down">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <Link to="/" className="hover:text-primary-600">خانه</Link><span>/</span>
              <Link to="/dashboard" className="hover:text-primary-600">داشبورد</Link><span>/</span>
              <span className="text-primary-600 font-medium">مدیریت محصولات</span>
            </div>
            <h1 className="text-3xl font-black text-gray-900">مدیریت محصولات</h1>
            <p className="text-gray-500">{filtered.length} محصول</p>
          </div>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="جستجوی محصول..." className="px-4 py-2.5 border-2 border-gray-200 rounded-xl outline-none focus:border-primary-400 w-full sm:w-64" />
        </div>

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden animate-scale-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">محصول</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">دسته</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">قیمت</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">وضعیت</th>
                  <th className="text-right px-6 py-4 text-sm font-bold text-gray-600">امتیاز</th>
                  <th className="text-left px-6 py-4 text-sm font-bold text-gray-600">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((product, i) => (
                  <tr key={product.id} className="border-t border-gray-100 hover:bg-primary-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-12 h-12 rounded-xl object-cover" />
                        <span className="font-bold text-gray-800 text-sm">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4"><span className="text-xs bg-gray-100 px-2 py-1 rounded-full">{product.category}</span></td>
                    <td className="px-6 py-4"><span className="font-bold text-primary-600">{formatPrice(product.price)}</span></td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {product.inStock ? 'موجود' : 'ناموجود'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        <span>{product.rating}</span>
                      </div>
                    </td>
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
