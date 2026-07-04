import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { CreditCard, ShoppingBag, ArrowRight, Sparkles, User, Mail, MapPin, BadgeCheck, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Checkout() {
  const { cart, cartSubtotal, clearCart, navigateTo } = useCart();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Confirmation

  // Form Fields
  const [shippingForm, setShippingForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
  });
  const [paymentForm, setPaymentForm] = useState({
    cardNum: '',
    expiry: '',
    cvv: '',
  });

  const [orderId] = useState(() => `PV-${Math.floor(100000 + Math.random() * 900000)}`);

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    // Finish checkout
    setStep(3);
    clearCart();

    // Trigger full screen confetti celebration!
    confetti({
      particleCount: 150,
      spread: 75,
      origin: { y: 0.6 }
    });
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="flex h-96 flex-col items-center justify-center text-center gap-4">
        <span className="text-4xl">🛒</span>
        <h2 className="text-xl font-bold font-display text-text-dark">Your cart is empty</h2>
        <p className="text-sm text-text-dark/50 max-w-xs">Add some toys to your cart before proceeding to checkout!</p>
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-3 bg-secondary text-white font-bold rounded-2xl shadow shadow-secondary/15 hover:scale-102 transition-transform cursor-pointer"
        >
          Explore Toys Catalog
        </button>
      </div>
    );
  }

  const tax = cartSubtotal * 0.08;
  const total = cartSubtotal + tax;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Checkout Progress Steps */}
      {step < 3 && (
        <div className="flex items-center justify-center gap-4 max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
              step >= 1 ? 'bg-primary text-white' : 'bg-white text-text-dark/40 border border-text-dark/10'
            }`}>
              1
            </span>
            <span className="text-xs font-bold text-text-dark">Shipping</span>
          </div>
          <div className="w-16 h-0.5 bg-text-dark/10" />
          <div className="flex items-center gap-2">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
              step >= 2 ? 'bg-primary text-white' : 'bg-white text-text-dark/40 border border-text-dark/10'
            }`}>
              2
            </span>
            <span className="text-xs font-bold text-text-dark/60">Payment</span>
          </div>
        </div>
      )}

      {/* Grid Layout (Forms + Summary) */}
      {step < 3 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Forms */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-text-dark/5 p-6 shadow-sm space-y-6">
            
            {/* Step 1: Shipping Details */}
            {step === 1 && (
              <form onSubmit={handleShippingSubmit} className="space-y-4">
                <h2 className="text-xl font-bold font-display text-text-dark flex items-center gap-2 border-b border-bg-neutral pb-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Shipping Details</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-dark/50 uppercase tracking-widest block">Full Name (Parent)</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.name}
                      onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full bg-bg-neutral/40 border border-text-dark/5 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-dark/50 uppercase tracking-widest block">Email Address</label>
                    <input
                      type="email"
                      required
                      value={shippingForm.email}
                      onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                      placeholder="parent@email.com"
                      className="w-full bg-bg-neutral/40 border border-text-dark/5 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-text-dark/50 uppercase tracking-widest block">Delivery Address</label>
                  <input
                    type="text"
                    required
                    value={shippingForm.address}
                    onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                    placeholder="123 Play Lane"
                    className="w-full bg-bg-neutral/40 border border-text-dark/5 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-dark/50 uppercase tracking-widest block">City</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.city}
                      onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                      placeholder="Toytown"
                      className="w-full bg-bg-neutral/40 border border-text-dark/5 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-dark/50 uppercase tracking-widest block">Zip Code</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.zip}
                      onChange={(e) => setShippingForm({ ...shippingForm, zip: e.target.value })}
                      placeholder="12345"
                      className="w-full bg-bg-neutral/40 border border-text-dark/5 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-secondary py-3.5 text-white font-extrabold text-sm shadow-md hover:scale-101 hover:shadow-lg transition-all cursor-pointer"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Step 2: Payment Details */}
            {step === 2 && (
              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <h2 className="text-xl font-bold font-display text-text-dark flex items-center gap-2 border-b border-bg-neutral pb-3">
                  <CreditCard className="w-5 h-5 text-secondary" />
                  <span>Payment Details</span>
                </h2>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-text-dark/50 uppercase tracking-widest block">Card Number</label>
                  <input
                    type="text"
                    required
                    value={paymentForm.cardNum}
                    onChange={(e) => setPaymentForm({ ...paymentForm, cardNum: e.target.value })}
                    placeholder="4000 1234 5678 9010"
                    maxLength="19"
                    className="w-full bg-bg-neutral/40 border border-text-dark/5 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-dark/50 uppercase tracking-widest block">Expiry (MM/YY)</label>
                    <input
                      type="text"
                      required
                      value={paymentForm.expiry}
                      onChange={(e) => setPaymentForm({ ...paymentForm, expiry: e.target.value })}
                      placeholder="12/28"
                      maxLength="5"
                      className="w-full bg-bg-neutral/40 border border-text-dark/5 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-dark/50 uppercase tracking-widest block">CVV</label>
                    <input
                      type="password"
                      required
                      value={paymentForm.cvv}
                      onChange={(e) => setPaymentForm({ ...paymentForm, cvv: e.target.value })}
                      placeholder="***"
                      maxLength="3"
                      className="w-full bg-bg-neutral/40 border border-text-dark/5 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-3.5 bg-bg-neutral text-text-dark text-xs font-bold rounded-2xl border border-text-dark/5 hover:bg-bg-neutral/70 transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-white font-extrabold text-sm shadow-md hover:scale-101 hover:shadow-lg transition-all cursor-pointer animate-pulse"
                  >
                    <Sparkles className="w-4 h-4 fill-current" />
                    <span>Complete Checkout & Dispatch Magic</span>
                  </button>
                </div>
              </form>
            )}

          </div>

          {/* Right Summary */}
          <div className="bg-white rounded-3xl border border-text-dark/5 p-6 shadow-sm space-y-4">
            <h3 className="font-bold font-display text-text-dark text-base border-b border-bg-neutral pb-3">Order Summary</h3>
            
            {/* Scrollable Summary List */}
            <div className="max-h-56 overflow-y-auto space-y-3 pr-1">
              {cart.map((item) => (
                <div key={`${item.product.id}-${item.ageRange}`} className="flex justify-between items-center text-xs">
                  <div className="space-y-0.5">
                    <span className="font-bold text-text-dark block line-clamp-1">{item.product.name}</span>
                    <span className="text-[10px] text-text-dark/45 font-semibold">Qty: {item.quantity} | Age: {item.ageRange}</span>
                  </div>
                  <span className="font-bold text-text-dark/80">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <hr className="border-bg-neutral" />

            <div className="space-y-2 text-xs font-semibold text-text-dark/60">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-secondary">
                <span>Delivery Shipping</span>
                <span>FREE</span>
              </div>
            </div>

            <hr className="border-bg-neutral" />

            <div className="flex justify-between items-center text-base font-black text-text-dark font-display">
              <span>Total Price</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

        </div>
      ) : (
        /* Confirmation Receipt Screen */
        <div className="max-w-md mx-auto bg-white rounded-[32px] border border-text-dark/5 shadow-xl p-8 space-y-6 text-center animate-fade-in relative overflow-hidden">
          
          {/* Confetti background flare */}
          <div className="absolute top-0 left-0 w-full h-2.5 bg-gradient-to-r from-primary via-secondary to-accent" />
          
          {/* Check Circle */}
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-500 mx-auto flex items-center justify-center">
            <BadgeCheck className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-display text-text-dark">Payment Confirmed!</h2>
            <p className="text-xs font-medium text-text-dark/50">Your toy order has been placed successfully. Get ready for play!</p>
          </div>

          {/* Receipt receipt Details */}
          <div className="bg-bg-neutral/40 border border-text-dark/5 rounded-2xl p-5 text-left text-xs space-y-3 font-semibold text-text-dark/70">
            <div className="flex justify-between">
              <span className="text-text-dark/40 font-bold uppercase tracking-wider">Order Reference</span>
              <span className="font-extrabold text-text-dark">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-dark/40 font-bold uppercase tracking-wider">Recipient Name</span>
              <span className="font-extrabold text-text-dark">{shippingForm.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-dark/40 font-bold uppercase tracking-wider">Shipping Address</span>
              <span className="font-extrabold text-text-dark">{shippingForm.address}, {shippingForm.city}</span>
            </div>
            
            <hr className="border-text-dark/5" />
            
            <div className="flex justify-between text-sm font-black text-text-dark font-display pt-1">
              <span>Grand Total Paid</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => navigateTo('home')}
              className="w-full py-3.5 bg-secondary text-white font-extrabold text-sm rounded-2xl shadow-md hover:scale-101 transition-all cursor-pointer"
            >
              Continue Exploring Toys
            </button>
            <div className="text-[10px] font-bold text-text-dark/30 uppercase tracking-widest">
              ✨ Receipt dispatched to {shippingForm.email}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
