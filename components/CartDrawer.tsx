import React from 'react';
import { X, Trash2, ShoppingBag, Flame, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onCheckout?: () => void; // Optional now as we handle nav internally
}

const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const navigate = useNavigate();
  const subtotal = cartItems.reduce((sum, item) => sum + item.finalPrice * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleCheckoutClick = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 right-0 max-w-md w-full bg-white z-[70] shadow-2xl transform transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
            <ShoppingBag className="text-primary" />
            Your Order
          </h2>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-red-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
              <ShoppingBag size={64} className="opacity-20" />
              <p className="text-lg">Your cart is empty.</p>
              <button onClick={onClose} className="text-primary font-bold hover:underline">
                Start Ordering
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.cartId} className="flex gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover self-start" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-900 truncate">{item.name}</h3>
                    <button
                        onClick={() => onRemoveItem(item.cartId)}
                        className="text-gray-400 hover:text-red-500 -mt-1 -mr-2 p-2"
                    >
                        <Trash2 size={16} />
                    </button>
                  </div>
                  
                  {/* Customizations Display */}
                  <div className="text-xs text-gray-500 space-y-1 mb-3 mt-1">
                    {item.selectedSize && (
                      <p>Size: <span className="font-medium text-gray-700">{item.selectedSize.name}</span></p>
                    )}
                    {item.selectedSpiceLevel && (
                      <p className="flex items-center gap-1">Spice: <span className="font-medium text-gray-700">{item.selectedSpiceLevel}</span> <Flame size={10} className="text-red-500 fill-current"/></p>
                    )}
                    {item.selectedAddons.length > 0 && (
                      <p>Addons: <span className="font-medium text-gray-700">{item.selectedAddons.map(a => a.name).join(', ')}</span></p>
                    )}
                    {item.instructions && (
                      <p className="flex items-start gap-1 mt-1 text-orange-700 bg-orange-50 p-1 rounded">
                         <FileText size={10} className="mt-0.5 shrink-0" />
                         <span className="italic">{item.instructions}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-primary font-bold">${item.finalPrice.toFixed(2)}</p>
                    <div className="flex items-center gap-3 bg-white rounded-lg border border-gray-200 shadow-sm p-1">
                        <button
                        onClick={() => onUpdateQuantity(item.cartId, -1)}
                        className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center hover:bg-gray-200 text-sm"
                        >
                        -
                        </button>
                        <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                        <button
                        onClick={() => onUpdateQuantity(item.cartId, 1)}
                        className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center hover:bg-gray-200 text-sm"
                        >
                        +
                        </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-6 bg-gray-50 border-t border-gray-200 space-y-4">
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Service Fee & Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-200">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handleCheckoutClick}
              className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-amber-700 transition-colors shadow-lg shadow-amber-500/30"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;