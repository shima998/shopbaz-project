import { useEffect, useState } from 'react';

export default function Loading({ fullScreen = false }) {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 100); return () => clearTimeout(t); }, []);

  if (!show) return null;

  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 rounded-full border-4 border-primary-100"></div>
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary-500 animate-spin"></div>
        <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-secondary-400 animate-spin" style={{ animationDuration: '0.8s' }}></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl">🛒</span>
        </div>
      </div>
      <p className="text-primary-700 font-medium animate-pulse">در حال بارگذاری...</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
        {content}
      </div>
    );
  }
  return <div className="flex items-center justify-center py-20">{content}</div>;
}
