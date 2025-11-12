import React from 'react';
import PropTypes from 'prop-types';

export default function Gallery({ items = [], onOpen }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" role="grid">
      {items.map((it, idx) => (
        <div
          key={it.id}
          className="relative overflow-hidden rounded-lg transform transition-all duration-500 hover:scale-105 hover:shadow-2xl tilt-hover"
          role="gridcell"
        >
          <img
            src={it.image}
            alt={it.title}
            loading="lazy"
            onError={(e) => {
              // fallback: simple SVG placeholder data URL
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="%23E5E7EB"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="%236B7280">Image non trouvée</text></svg>';
            }}
            className="w-full h-56 sm:h-48 md:h-56 object-cover block"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end opacity-0 hover:opacity-100 transition-opacity duration-300">
            <div className="p-4 text-white w-full">
              <div className="font-semibold text-lg">{it.title}</div>
              <button
                onClick={() => onOpen(idx)}
                className="mt-2 inline-flex items-center px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white text-sm"
                aria-label={`Ouvrir ${it.title}`}
              >
                Voir
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

Gallery.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      image: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired
    })
  ).isRequired,
  onOpen: PropTypes.func.isRequired
};

