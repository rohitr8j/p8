import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) {
  const [done, setDone] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  const handleCheckout = () => {
    setDone(true);
    setTimeout(() => {
      onClear();
      setDone(false);
      onClose();
    }, 1800);
  };

  return (
    <div
      className="psf-drawer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <aside className="psf-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="psf-drawer-head">
          <span>BAG ({items.reduce((s, i) => s + i.qty, 0)})</span>
          <button type="button" onClick={onClose} aria-label="Close bag">
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="psf-drawer-body">
          {done ? (
            <div className="psf-drawer-empty">
              <p className="psf-eyebrow">ORDER CONFIRMED</p>
              <p>Your 21+ discreet dispatch has been reserved.</p>
            </div>
          ) : items.length === 0 ? (
            <div className="psf-drawer-empty">
              <p>Your bag is currently empty.</p>
            </div>
          ) : (
            <ul className="psf-cart-list">
              {items.map((item) => (
                <li key={item.id} className="psf-cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="psf-cart-meta">
                    <span className="psf-cart-cat">{item.categoryLabel}</span>
                    <h4>{item.name}</h4>
                    <div className="psf-cart-row">
                      <div className="psf-qty psf-qty-sm">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        >
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        >
                          +
                        </button>
                      </div>
                      <span className="psf-cart-price">
                        ${item.price * item.qty}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="psf-cart-remove"
                    onClick={() => onRemove(item.id)}
                    aria-label="Remove item"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !done && (
          <div className="psf-drawer-foot">
            <div className="psf-drawer-total">
              <span>TOTAL</span>
              <strong>${subtotal}</strong>
            </div>
            <button
              type="button"
              className="psf-btn psf-btn-lime psf-btn-full"
              onClick={handleCheckout}
            >
              <span>CHECKOUT</span>
              <span>→</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
