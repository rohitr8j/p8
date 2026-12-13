import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, qty);
    onClose();
  };

  return (
    <div
      className="psf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div className="psf-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="psf-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={18} strokeWidth={1.5} />
        </button>

        <div className="psf-modal-media">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="psf-modal-body">
          <p className="psf-eyebrow">{product.categoryLabel}</p>
          <h2 className="psf-modal-title">{product.name}</h2>
          <p className="psf-modal-meta">
            <span className="psf-tag">{product.badge}</span>
            <span>{product.thc}</span>
            <span>${product.price}</span>
          </p>

          <p className="psf-modal-desc">{product.description}</p>

          <div className="psf-modal-specs">
            {product.specs.map((s) => (
              <div key={s.label} className="psf-spec-row">
                <span>{s.label}</span>
                <strong>{s.value}</strong>
              </div>
            ))}
          </div>

          <div className="psf-modal-actions">
            <div className="psf-qty">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span>{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="psf-btn psf-btn-dark psf-modal-add"
              onClick={handleAdd}
            >
              <span>ADD TO BAG — ${product.price * qty}</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
