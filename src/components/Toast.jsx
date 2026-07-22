import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectToast, hideToast } from '../redux/slices/uiSlice';

export default function Toast() {
  const dispatch = useDispatch();
  const toast = useSelector(selectToast);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => dispatch(hideToast()), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, dispatch]);

  if (!toast) return null;

  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const colors = {
    success: 'border-green-500 bg-green-50 text-green-800',
    error: 'border-red-500 bg-red-50 text-red-800',
    info: 'border-blue-500 bg-blue-50 text-blue-800',
    warning: 'border-yellow-500 bg-yellow-50 text-yellow-800',
  };

  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] animate-slide-down">
      <div className={`flex items-center gap-3 px-6 py-3 rounded-xl border-2 shadow-lg ${colors[toast.type] || colors.info}`}>
        <span className="text-xl">{icons[toast.type] || icons.info}</span>
        <span className="font-medium">{toast.message}</span>
        <button onClick={() => dispatch(hideToast())} className="mr-3 opacity-60 hover:opacity-100">✕</button>
      </div>
    </div>
  );
}
