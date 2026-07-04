import React from 'react';
import { useCart } from '../context/CartContext';
import { X, Plus, Minus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    navigateTo
  } = useCart();

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigateTo('checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-text-dark/40 backdrop-blur-sm cursor-pointer"
          />

          {/* Cart Panel Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-bg-neutral p-5">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold font-display text-text-dark">Your Magic Cart</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-xl p-2 hover:bg-bg-neutral text-text-dark/60 hover:text-text-dark transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center gap-4 py-12">
                  <div className="w-20 h-20 rounded-full bg-bg-neutral flex items-center justify-center text-primary/30">
                    <ShoppingBag className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-display text-text-dark">Your cart is empty</h3>
                    <p className="text-sm text-text-dark/50 mt-1">Looks like you haven't added any magic yet!</p>
                  </div>
                  <button
                    onClick={() => { setIsCartOpen(false); navigateTo('shop'); }}
                    className="mt-2 inline-flex items-center gap-2 rounded-2xl bg-secondary px-6 py-3 text-sm font-bold text-white shadow-md shadow-secondary/20 hover:scale-102 hover:shadow-lg hover:shadow-secondary/30 transition-all cursor-pointer"
                  >
                    Start Exploring
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <motion.div
                    key={`${item.product.id}-${item.ageRange}`}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-4 p-3 rounded-2xl border border-bg-neutral bg-bg-neutral/20 relative"
                  >
                    {/* SVG/Mini Icon Profile representation of model */}
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm border border-bg-neutral relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-bg-neutral/40 to-transparent" />
                      {/* Stylized rendering depending on model */}
                      <span className="text-2xl font-bold filter drop-shadow">
                        {item.product.model3d === 'toy-car' && '🏎️'}
                        {item.product.model3d === 'building-blocks' && '🧱'}
                        {item.product.model3d === 'space-rocket' && '🚀'}
                        {item.product.model3d === 'toy-robot' && '🤖'}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-text-dark leading-tight line-clamp-1">
                            {item.product.name}
                          </h4>
                          <span className="font-bold text-primary text-sm whitespace-nowrap ml-2">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        <span className="inline-block mt-1 text-[10px] font-semibold bg-white px-2 py-0.5 rounded-full border border-text-dark/5 text-text-dark/60">
                          Age: {item.ageRange} yrs
                        </span>
                      </div>

                      {/* Controls */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1.5 bg-white border border-text-dark/5 rounded-xl px-1.5 py-0.5">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.ageRange, -1)}
                            className="p-1 hover:bg-bg-neutral rounded-lg text-text-dark/60 hover:text-text-dark transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-text-dark px-1.5 min-w-[16px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.ageRange, 1)}
                            className="p-1 hover:bg-bg-neutral rounded-lg text-text-dark/60 hover:text-text-dark transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.product.id, item.ageRange)}
                          className="p-1.5 hover:bg-red-50 text-red-400 hover:text-red-500 rounded-xl transition-colors cursor-pointer"
                          aria-label="Remove Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="border-t border-bg-neutral bg-bg-neutral/30 p-5 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm text-text-dark/60 font-semibold">
                    <span>Shipping</span>
                    <span className="text-secondary uppercase">Free</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-text-dark">
                    <span>Subtotal</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckoutClick}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-accent2 py-4 text-center text-sm font-bold text-white shadow-lg shadow-accent2/20 hover:shadow-xl hover:shadow-accent2/35 hover:scale-101 hover:glow-accent2 transition-all cursor-pointer"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
