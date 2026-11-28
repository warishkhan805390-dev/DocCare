import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Product } from '../data/healthcareData';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [orderId, setOrderId] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 50;
  const deliveryFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 4.99;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !deliveryAddress.trim()) {
      setCheckoutError('Please enter your name and delivery address.');
      return;
    }
    if (customerPhone.replace(/\D/g, '').length < 7) {
      setCheckoutError('Please provide a valid phone number for delivery updates.');
      return;
    }
    setCheckoutError('');
    setOrderId(`RX-${Math.floor(10000 + Math.random() * 90000)}`);
    onClearCart();
  };

  const handleClose = () => {
    setOrderId(null);
    setCheckoutError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col border-l border-slate-200 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#1B6CE5]" />
            <h2 id="cart-drawer-title" className="text-lg font-bold text-slate-900">
              Pharmacy Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close pharmacy bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {orderId ? (
            <div className="space-y-5 py-6">
              <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Order Confirmed — Preparing Dispatch</span>
                </div>
                <p className="text-sm text-emerald-900">
                  Order <span className="font-mono-tabular font-semibold">#{orderId}</span> is scheduled for same-day Cash on Delivery to{' '}
                  <strong>{deliveryAddress}</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 px-4 rounded-lg bg-[#1B6CE5] hover:bg-[#1557BD] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 mx-auto flex items-center justify-center text-slate-400">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="text-base font-semibold text-slate-900">Your pharmacy bag is empty</p>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                Add vitamins, heart supplements, or diagnostic kits to order same-day delivery.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Free delivery progress */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600">
                {subtotal >= freeShippingThreshold ? (
                  <span className="font-semibold text-emerald-700">
                    Free same-day pharmacy delivery unlocked.
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <strong className="text-slate-900 tabular-nums">
                      ${(freeShippingThreshold - subtotal).toFixed(2)}
                    </strong>{' '}
                    more for free same-day delivery.
                  </span>
                )}
              </div>

              {/* Line items */}
              <ul className="divide-y divide-slate-100">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="py-4 flex gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-cover bg-slate-100 shrink-0 border border-slate-200"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-slate-900 truncate">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-slate-400 hover:text-red-600 p-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{product.packSize}</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-slate-200 rounded-lg">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 inline-flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 inline-flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-slate-900 tabular-nums">
                          ${(product.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Cash on Delivery Form */}
              <form id="cod-checkout-form" onSubmit={handlePlaceOrder} className="space-y-3 pt-4 border-t border-slate-200">
                <h3 className="text-sm font-bold text-slate-900">
                  Express Delivery Details (Cash or Card on Delivery)
                </h3>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Recipient Full Name"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1B6CE5] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Mobile Number"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1B6CE5] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Street Address, City & Postal Code"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1B6CE5] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                {checkoutError && (
                  <p className="text-xs font-medium text-red-600">{checkoutError}</p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !orderId && (
          <div className="border-t border-slate-200 p-6 bg-slate-50 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t border-slate-200">
                <span>Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              type="submit"
              form="cod-checkout-form"
              className="w-full py-3 px-5 rounded-lg bg-[#1B6CE5] hover:bg-[#1557BD] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Confirm Pharmacy Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
