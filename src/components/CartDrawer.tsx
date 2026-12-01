import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, Size } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: Size, delta: number) => void;
  onRemoveItem: (productId: string, size: Size) => void;
  onBrowseShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onBrowseShop,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        id="cart-overlay"
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#24171A]/45 transition-opacity"
      />

      <aside
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="relative z-10 w-full max-w-md bg-[#FFFCF7] h-full flex flex-col border-l border-[#E9DDCF] shadow-xl"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E9DDCF]">
          <h2 className="font-display text-2xl font-semibold text-[#590D22]">Your bag</h2>
          <button
            id="cart-close"
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#590D22] hover:bg-[#E9DDCF]/60 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div id="cart-items" className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-[#F4EDE3] flex items-center justify-center text-[#590D22] mb-4">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-base font-medium text-[#24171A]">Your bag is empty</p>
              <p className="mt-1 text-sm text-[#665559] max-w-xs">
                Explore all 16 heavyweight conversation-starter tees in the shop.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseShop();
                }}
                className="mt-6 px-5 py-2.5 rounded-lg text-sm font-medium text-[#FFFCF7] bg-[#590D22] hover:bg-[#440819] transition-colors"
              >
                Browse the shop
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E9DDCF]">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}`}
                  className="py-4 flex gap-4 items-start"
                >
                  <div className="w-24 aspect-[4/3] rounded-lg bg-[#EAE2D6] overflow-hidden shrink-0 border border-[#E9DDCF]">
                    <img
                      src={item.product.image}
                      alt={`${item.product.name} tee`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-sans text-sm font-semibold text-[#24171A] truncate">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-[#665559] mt-0.5">
                          Size {item.size} · {item.product.colourway}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-[#590D22] tabular-nums shrink-0">
                        £{item.product.price * item.quantity}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E9DDCF] rounded-lg bg-[#F4EDE3]/60">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.size, -1)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#590D22] hover:bg-[#E9DDCF]/70 rounded-l-lg transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-2.5 text-xs font-medium text-[#24171A] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.size, 1)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#590D22] hover:bg-[#E9DDCF]/70 rounded-r-lg transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        aria-label={`Remove ${item.product.name} size ${item.size}`}
                        className="p-1.5 text-[#665559] hover:text-[#590D22] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[#E9DDCF] bg-[#F4EDE3]/60 px-6 py-5 space-y-3">
          <div className="flex items-center justify-between text-base font-semibold text-[#24171A]">
            <span>Subtotal</span>
            <span id="cart-subtotal" className="tabular-nums text-[#590D22]">
              £{subtotal}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[#665559]">
            Demo only — checkout is not available. No orders or payment details are collected.
          </p>
        </div>
      </aside>
    </div>
  );
};
