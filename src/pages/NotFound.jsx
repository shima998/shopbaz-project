import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="pt-24 min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-primary-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-secondary-400/20 rounded-full blur-3xl animate-float-delayed"></div>
      </div>
      <div className="relative z-10 text-center px-4">
        <div className="text-9xl font-black text-gradient mb-4 animate-bounce-gentle">۴۰۴</div>
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">صفحه مورد نظر یافت نشد!</h1>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">صفحه‌ای که به دنبال آن هستید وجود ندارد یا حذف شده است.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/" className="px-8 py-3.5 bg-gradient-main text-white rounded-2xl font-bold hover:shadow-glow transition-all duration-300 hover:scale-105">
            بازگشت به خانه
          </Link>
          <Link to="/shop" className="px-8 py-3.5 border-2 border-gray-300 text-gray-700 rounded-2xl font-bold hover:border-primary-400 transition-all duration-300 hover:scale-105">
            مشاهده فروشگاه
          </Link>
        </div>
      </div>
    </div>
  );
}
