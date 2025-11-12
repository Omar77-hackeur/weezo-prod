import React, { useEffect } from 'react';

export default function Lightbox({ items = [], index = 0, onClose, onPrev, onNext }) {
  // Keyboard navigation: Esc to close, arrows to navigate
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext]);

  if (items.length === 0) return null;
  const item = items[index];

  return (
    <div className="fixed inset-0 lightbox flex items-center justify-center bg-black/80 p-4">
      <div className="relative max-w-5xl w-full">
        <button onClick={onClose} aria-label="Fermer" className="absolute top-3 right-3 z-50 bg-white/90 rounded-full p-2 shadow">✕</button>
        <button onClick={onPrev} aria-label="Précédent" className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow">‹</button>
        <div className="flex items-center justify-center">
          <img src={item.image} alt={item.title} loading="lazy" className="w-full h-[70vh] object-contain rounded-md shadow-lg bg-black" />
        </div>
        <div className="mt-3 text-white text-center font-semibold">{item.title}</div>
        <button onClick={onNext} aria-label="Suivant" className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow">›</button>
      </div>
    </div>
  );
}
