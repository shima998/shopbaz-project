import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { showToast } from '../redux/slices/uiSlice';

export default function ProductCard({ product, index = 0 }) {
  const dispatch = useDispatch();
  const [isHovered, setIsHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [adding, setAdding] = useState(false);

  const formatPrice = (p) => p.toLocaleString('fa-IR');

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.image,
      quantity: 1,
    }));
    dispatch(showToast({ type: 'success', message: `${product.name} به سبد خرید اضافه شد` }));
    setTimeout(() => setAdding(false), 600);
  };

  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  return (
    <div
      className="group animate-slide-up"
      style={{ animationDelay: `${(index % 6) * 0.1}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.slug}`} className="block relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
        <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-primary-50 to-secondary-50">
          {!imgLoaded && (
            <div className="absolute inset-0 bg-gray-100 animate-shimmer"></div>
          )}
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-700 ${imgLoaded ? 'opacity-100' : 'opacity-0'} ${isHovered ? 'scale-110' : 'scale-100'}`}
            onLoad={() => setImgLoaded(true)}
          />

          <div className={`absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

          {product.badge && (
            <div className="absolute top-3 right-3 z-10">
              <span className="px-3 py-1.5 bg-gradient-main text-white text-xs font-bold rounded-full shadow-lg animate-bounce-gentle">
                {product.badge}
              </span>
            </div>
          )}

          {discount > 0 && (
            <div className="absolute top-3 left-3 z-10">
              <span className="px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-full shadow-lg">
                {discount}%-
              </span>
            </div>
          )}

          <div className={`absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform ${isHovered ? 'translate-y-0' : 'translate-y-4'}`}>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`px-5 py-2.5 bg-white text-primary-600 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${adding ? 'scale-90 opacity-70' : ''} ${!product.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {!product.inStock ? 'ناموجود' : adding ? '✓ اضافه شد' : 'افزودن به سبد'}
            </button>
            <Link to={`/product/${product.slug}`} className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-gray-700">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
            </Link>
          </div>

          {!product.inStock && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
              <span className="px-4 py-2 bg-gray-800 text-white rounded-full text-sm font-bold">ناموجود</span>
            </div>
          )}
        </div>

        <div className="p-4 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{product.category}</span>
            <div className="flex items-center gap-0.5">
              <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              <span className="text-xs text-gray-600 font-medium">{product.rating}</span>
              <span className="text-xs text-gray-400">({product.reviews.toLocaleString('fa-IR')})</span>
            </div>
          </div>

          <h3 className="font-bold text-gray-800 mb-1.5 line-clamp-2 group-hover:text-primary-600 transition-colors duration-300">{product.name}</h3>

          <div className="mt-auto pt-2 flex items-baseline gap-2">
            <span className="text-lg font-bold text-gradient">{formatPrice(product.price)}</span>
            <span className="text-xs text-gray-400">تومان</span>
            {product.oldPrice && (
              <span className="text-sm text-gray-400 line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
        </div>

        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-main transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right`}></div>
      </Link>
    </div>
  );
}
