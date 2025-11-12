import React, { useState, useCallback } from 'react';
import { ToastContext } from './toast-context';

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback(({ title, description, duration = 4000 }) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, title, description }]);
    setTimeout(() => {
      setToasts((t) => t.filter(x => x.id !== id));
    }, duration);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        {toasts.map(t => (
          <div key={t.id} className="max-w-sm w-full bg-white border border-gray-200 shadow px-4 py-3 rounded-md">
            <div className="font-semibold text-sm">{t.title}</div>
            {t.description && <div className="text-xs text-gray-600 mt-1">{t.description}</div>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export default ToastProvider;
