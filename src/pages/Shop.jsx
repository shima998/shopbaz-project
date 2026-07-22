import { useEffect, useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import { setProducts, setCategory, setSortBy, setPriceRange, setSearchQuery, setCurrentPage, applyFilters, selectFilteredProducts, selectProductState } from '../redux/slices/productSlice';
import { products as allProducts, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';

export default function Shop() {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const filteredProducts = useSelector(selectFilteredProducts);
  const { selectedCategory, sortBy, searchQuery, priceRange, currentPage, itemsPerPage } = useSelector(selectProductState);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dispatch(setProducts(allProducts));
    const cat = searchParams.get('category');
    if (cat) dispatch(setCategory(cat));
    const q = searchParams.get('q');
    if (q) dispatch(setSearchQuery(q));
    setTimeout(() => setLoading(false), 400);
  }, [dispatch, searchParams]);

  useEffect(() => {
    dispatch(applyFilters());
  }, [dispatch, selectedCategory, sortBy, searchQuery, priceRange]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const formatPrice = (p) => p.toLocaleString('fa-IR');

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8 animate-slide-down">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <Link to="/" className="hover:text-primary-600 transition-colors">خانه</Link>
            <span>/</span>
            <span className="text-primary-600 font-medium">فروشگاه</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900">فروشگاه</h1>
          <p className="text-gray-500 mt-2">{filteredProducts.length.toLocaleString('fa-IR')} محصول یافت شد</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-72 flex-shrink-0">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">دسته‌بندی</h3>
                <div className="space-y-2">
                  <button onClick={() => dispatch(setCategory('all'))} className={`w-full text-right px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${selectedCategory === 'all' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                    همه محصولات
                  </button>
                  {categories.map((cat) => (
                    <button key={cat.id} onClick={() => dispatch(setCategory(cat.slug))} className={`w-full text-right px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${selectedCategory === cat.slug ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                      <span>{cat.icon}</span>
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">محدوده قیمت</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-500">حداقل: {formatPrice(priceRange.min)} تومان</label>
                    <input type="range" min="0" max="50000000" step="100000" value={priceRange.min} onChange={(e) => dispatch(setPriceRange({ ...priceRange, min: Number(e.target.value) }))} className="w-full accent-primary-500" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">حداکثر: {formatPrice(priceRange.max)} تومان</label>
                    <input type="range" min="0" max="50000000" step="100000" value={priceRange.max} onChange={(e) => dispatch(setPriceRange({ ...priceRange, max: Number(e.target.value) }))} className="w-full accent-primary-500" />
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="number" value={priceRange.min} onChange={(e) => dispatch(setPriceRange({ ...priceRange, min: Number(e.target.value) || 0 }))} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-primary-400" placeholder="از" />
                    <span className="text-gray-400">-</span>
                    <input type="number" value={priceRange.max} onChange={(e) => dispatch(setPriceRange({ ...priceRange, max: Number(e.target.value) || 0 }))} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-primary-400" placeholder="تا" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">مرتب‌سازی</h3>
                <select value={sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-primary-400 bg-white">
                  <option value="default">پیش‌فرض</option>
                  <option value="price-asc">قیمت: کم به زیاد</option>
                  <option value="price-desc">قیمت: زیاد به کم</option>
                  <option value="rating">بیشترین امتیاز</option>
                  <option value="newest">جدیدترین</option>
                </select>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            {loading ? (
              <Loading />
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <span className="text-6xl">🔍</span>
                <h3 className="text-xl font-bold text-gray-800 mt-4">محصولی یافت نشد</h3>
                <p className="text-gray-500 mt-2">محصولی با این مشخصات وجود ندارد</p>
                <button onClick={() => { dispatch(setCategory('all')); dispatch(setSearchQuery('')); dispatch(setPriceRange({ min: 0, max: 50000000 })); }} className="mt-6 px-6 py-3 bg-gradient-main text-white rounded-xl font-medium hover:shadow-glow-sm transition-all">
                  پاک کردن فیلترها
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginatedProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-12">
                    <button onClick={() => dispatch(setCurrentPage(Math.max(1, currentPage - 1)))} disabled={currentPage === 1} className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium hover:border-primary-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
                      قبلی
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button key={page} onClick={() => dispatch(setCurrentPage(page))} className={`w-10 h-10 rounded-xl text-sm font-bold transition-all duration-300 ${currentPage === page ? 'bg-gradient-main text-white shadow-glow-sm' : 'border border-gray-200 text-gray-600 hover:border-primary-400'}`}>
                        {page}
                      </button>
                    ))}
                    <button onClick={() => dispatch(setCurrentPage(Math.min(totalPages, currentPage + 1)))} disabled={currentPage === totalPages} className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium hover:border-primary-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
                      بعدی
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
