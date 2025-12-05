import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CreditCard, 
  MapPin, 
  Wallet, 
  Banknote, 
  ChevronLeft, 
  ShieldCheck, 
  Tag,
  Check
} from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onPlaceOrder: () => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cartItems, onPlaceOrder }) => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [appliedCode, setAppliedCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + item.finalPrice * item.quantity, 0);
  const tax = subtotal * 0.08;
  const deliveryFee = subtotal > 50 ? 0 : 5.00;
  const total = subtotal + tax + deliveryFee - discount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'SWAAD20') {
      const discountAmount = subtotal * 0.20;
      setDiscount(discountAmount);
      setAppliedCode('SWAAD20');
    } else if (promoCode.toUpperCase() === 'WELCOME10') {
      setDiscount(10);
      setAppliedCode('WELCOME10');
    } else {
      alert('Invalid promo code');
      setDiscount(0);
      setAppliedCode('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onPlaceOrder();
      navigate('/');
      alert('Order placed successfully! Check your email for details.');
    }, 2000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <button 
          onClick={() => navigate('/menu')}
          className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-amber-700 transition-colors"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate('/menu')} 
          className="flex items-center text-gray-600 hover:text-primary mb-8 transition-colors font-medium"
        >
          <ChevronLeft size={20} /> Back to Menu
        </button>

        <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Left Column: Billing & Payment */}
          <div className="flex-1 space-y-8">
            <form id="checkout-form" onSubmit={handleSubmit}>
              
              {/* Delivery Address */}
              <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <MapPin className="text-primary" /> Delivery Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">First Name</label>
                    <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Last Name</label>
                    <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Street Address</label>
                    <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" placeholder="123 Foodie Lane" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">City</label>
                    <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Zip Code</label>
                    <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Phone Number</label>
                    <input required type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                  </div>
                </div>
              </section>

              {/* Payment Method */}
              <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <CreditCard className="text-primary" /> Payment Method
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                      paymentMethod === 'card' 
                        ? 'border-primary bg-orange-50 text-primary' 
                        : 'border-gray-200 hover:border-orange-200 text-gray-600'
                    }`}
                  >
                    <CreditCard size={24} />
                    <span className="font-bold text-sm">Credit Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                      paymentMethod === 'upi' 
                        ? 'border-primary bg-orange-50 text-primary' 
                        : 'border-gray-200 hover:border-orange-200 text-gray-600'
                    }`}
                  >
                    <Wallet size={24} />
                    <span className="font-bold text-sm">UPI / Wallet</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                      paymentMethod === 'cod' 
                        ? 'border-primary bg-orange-50 text-primary' 
                        : 'border-gray-200 hover:border-orange-200 text-gray-600'
                    }`}
                  >
                    <Banknote size={24} />
                    <span className="font-bold text-sm">Cash on Delivery</span>
                  </button>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Card Number</label>
                      <div className="relative">
                        <input required type="text" placeholder="0000 0000 0000 0000" className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                        <CreditCard className="absolute left-4 top-3.5 text-gray-400" size={20} />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Expiry Date</label>
                        <input required type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">CVV</label>
                        <input required type="password" placeholder="123" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Cardholder Name</label>
                      <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                    </div>
                  </div>
                )}
                
                {paymentMethod === 'upi' && (
                  <div className="animate-fade-in p-4 bg-blue-50 text-blue-800 rounded-xl text-sm border border-blue-100 flex items-center gap-3">
                    <ShieldCheck size={20} />
                    You will be redirected to your secure wallet for payment.
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="animate-fade-in p-4 bg-green-50 text-green-800 rounded-xl text-sm border border-green-100 flex items-center gap-3">
                    <Check size={20} />
                    Please have the exact amount ready upon delivery.
                  </div>
                )}
              </section>
            </form>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:w-96 shrink-0">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden sticky top-24">
              <div className="p-6 bg-gray-900 text-white">
                <h3 className="text-xl font-serif font-bold">Order Summary</h3>
                <p className="text-gray-400 text-sm mt-1">{cartItems.length} Items in Cart</p>
              </div>

              {/* Item List (Condensed) */}
              <div className="p-6 max-h-64 overflow-y-auto border-b border-gray-100 space-y-4 bg-gray-50">
                {cartItems.map(item => (
                  <div key={item.cartId} className="flex justify-between gap-4 text-sm">
                    <div>
                      <span className="font-bold text-gray-900">{item.quantity}x {item.name}</span>
                      <div className="text-xs text-gray-500">
                        {item.selectedSize?.name !== 'Regular' && <span>{item.selectedSize?.name}, </span>}
                        {item.selectedAddons.length > 0 && <span>+{item.selectedAddons.length} addons</span>}
                      </div>
                    </div>
                    <span className="font-medium text-gray-700">${(item.finalPrice * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="p-6 border-b border-gray-100">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Promo Code</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input 
                      type="text" 
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Try SWAAD20"
                      disabled={!!appliedCode}
                      className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                    <Tag size={16} className="absolute left-3 top-2.5 text-gray-400" />
                  </div>
                  {appliedCode ? (
                    <button 
                      type="button"
                      onClick={() => { setAppliedCode(''); setDiscount(0); setPromoCode(''); }}
                      className="px-4 py-2 bg-gray-200 text-gray-600 rounded-lg text-sm font-bold hover:bg-gray-300"
                    >
                      Remove
                    </button>
                  ) : (
                    <button 
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-bold hover:bg-gray-800"
                    >
                      Apply
                    </button>
                  )}
                </div>
                {appliedCode && (
                  <p className="text-green-600 text-xs mt-2 font-bold flex items-center gap-1">
                    <Check size={12} /> Coupon '{appliedCode}' applied successfully!
                  </p>
                )}
              </div>

              {/* Totals */}
              <div className="p-6 space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? <span className="text-green-600 font-bold">Free</span> : `$${deliveryFee.toFixed(2)}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600 font-bold">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between text-xl font-bold text-gray-900">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <div className="p-6 pt-0">
                <button
                  form="checkout-form"
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-amber-700 transition-all shadow-lg hover:shadow-amber-500/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                </button>
                <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                  <ShieldCheck size={12} /> Secure 256-bit SSL encrypted payment
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;