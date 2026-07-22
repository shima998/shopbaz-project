import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setProducts } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { showToast } from '../redux/slices/uiSlice';
import { products as allProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';

export default function ProductDetail() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const products = useSelector((s) => s.products.items);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(setProducts(allProducts));
    }
    const found = allProducts.find(p => p.slug === slug) || null;
    setProduct(found);
    setLoading(false);
    setSelectedImage(0);
    setQuantity(1);
    setAddedToCart(false);
  }, [slug, dispatch, products.length]);

  useEffect(() => {
    if (product && product.colors && product.colors.length > 0) {
      setSelectedColor(product.colors[0]);
    }
  }, [product]);

  const formatPrice = (p) => p?.toLocaleString('fa-IR');

  const relatedProducts = product
    ? allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
    : [];

  const handleAddToCart = () => {
    if (!product || !product.inStock) return;
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.image,
      quantity,
      color: selectedColor,
    }));
    setAddedToCart(true);
    dispatch(showToast({ type: 'success', message: `${product.name} به سبد خرید اضافه شد` }));
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) return <Loading fullScreen />;
  if (!product) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl">😕</span>
          <h2 className="text-2xl font-bold text-gray-800 mt-4">محصول یافت نشد</h2>
          <p className="text-gray-500 mt-2">محصول مورد نظر وجود ندارد</p>
          <Link to="/shop" className="inline-block mt-6 px-8 py-3 bg-gradient-main text-white rounded-xl font-bold hover:shadow-glow-sm transition-all">بازگشت به فروشگاه</Link>
        </div>
      </div>
    );
  }

  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6 animate-fade-in">
          <Link to="/" className="hover:text-primary-600 transition-colors">خانه</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary-600 transition-colors">فروشگاه</Link>
          <span>/</span>
          <span className="text-primary-600 font-medium">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          <div className="space-y-4 animate-slide-up">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-primary-50 to-secondary-50 shadow-lg group">
              <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" />
              {product.badge && (
                <div className="absolute top-4 right-4">
                  <span className="px-4 py-2 bg-gradient-main text-white text-sm font-bold rounded-full shadow-lg">{product.badge}</span>
                </div>
              )}
              {discount > 0 && (
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-2 bg-red-500 text-white text-sm font-bold rounded-full shadow-lg">{discount}% تخفیف</span>
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${selectedImage === i ? 'border-primary-500 shadow-glow-sm' : 'border-gray-200 hover:border-primary-300'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6 animate-slide-up stagger-2">
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-gray-900">{product.name}</h1>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className={`w-5 h-5 ${star <= Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-sm text-gray-500 mr-2">{product.rating} ({product.reviews.toLocaleString('fa-IR')} نظر)</span>
                </div>
              </div>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-gradient">{formatPrice(product.price)}</span>
              <span className="text-sm text-gray-400">تومان</span>
              {product.oldPrice && (
                <span className="text-xl text-gray-400 line-through">{formatPrice(product.oldPrice)}</span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed">{product.description}</p>

            {product.colors && product.colors.length > 0 && (
              <div>
                <h3 className="font-bold text-gray-800 mb-3">رنگ: {selectedColor}</h3>
                <div className="flex gap-3">
                  {product.colors.map((color, i) => (
                    <button key={i} onClick={() => setSelectedColor(color)} className={`w-10 h-10 rounded-xl border-2 transition-all duration-300 ${selectedColor === color ? 'border-primary-500 scale-110 shadow-glow-sm' : 'border-gray-300 hover:border-primary-300'}`} style={{ backgroundColor: color }} title={color}></button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-4">
              <div className="flex items-center border-2 border-gray-200 rounded-2xl overflow-hidden">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 transition-colors text-lg font-bold">−</button>
                <span className="w-14 text-center font-bold text-lg">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 transition-colors text-lg font-bold">+</button>
              </div>
              <span className="text-sm text-gray-500">موجودی: {product.inStock ? '✅ موجود' : '❌ ناموجود'}</span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 py-4 rounded-2xl font-bold text-lg transition-all duration-500 ${addedToCart ? 'bg-green-500 text-white scale-105' : product.inStock ? 'bg-gradient-main text-white hover:shadow-glow hover:scale-[1.02]' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
              >
                {!product.inStock ? 'ناموجود' : addedToCart ? '✓ اضافه شد به سبد خرید' : 'افزودن به سبد خرید'}
              </button>
            </div>

            <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="text-lg">🚚</span>
                ارسال سریع ۲۴ ساعته
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="text-lg">🛡️</span>
                ضمانت بازگشت کالا
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="text-lg">💎</span>
                پرداخت امن
              </div>
            </div>
          </div>
        </div>

        {product.specs && Object.keys(product.specs).length > 0 && (
          <div className="mt-16 animate-slide-up">
            <h2 className="text-2xl font-black text-gray-900 mb-6">مشخصات فنی</h2>
            <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
              <table className="w-full">
                <tbody>
                  {Object.entries(product.specs).map(([key, value], i) => (
                    <tr key={i} className={`${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'} transition-colors hover:bg-primary-50/50`}>
                      <td className="px-6 py-4 font-bold text-gray-800 w-48">{key}</td>
                      <td className="px-6 py-4 text-gray-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-black text-gray-900 mb-6">محصولات مرتبط</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
