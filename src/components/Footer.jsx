import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../config/storeConfig';
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const { navigateTo } = useCart();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <footer className="bg-text-dark text-white border-t border-text-dark/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <button
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2 text-2xl font-bold tracking-tight font-display cursor-pointer focus:outline-none"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white">
                <Sparkles className="w-4.5 h-4.5 fill-current" />
              </span>
              <span className="text-white">
                {storeConfig.storeName}
              </span>
            </button>
            <p className="text-sm text-white/60 font-medium">
              We design and craft premium, eco-friendly 3D toys designed to ignite early learning and limitless imagination.
            </p>
            <div className="flex gap-3 text-white/50 animate-fade-in">
              <a href="#" aria-label="Instagram" className="hover:text-primary transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#" aria-label="Facebook" className="hover:text-primary transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-primary transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                  <polygon points="10 15 15 12 10 9" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          {/* Sitemap links */}
          <div>
            <h3 className="text-sm font-bold text-accent uppercase tracking-wider font-display mb-4">Shop Categories</h3>
            <ul className="space-y-2.5 text-sm text-white/70 font-medium">
              {storeConfig.categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      sessionStorage.setItem('playverse_category', cat.id);
                      navigateTo('shop');
                      window.dispatchEvent(new Event('playverse_category_update'));
                    }}
                    className="hover:text-secondary transition-colors cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-secondary uppercase tracking-wider font-display mb-4">Customer Care</h3>
            <ul className="space-y-2.5 text-sm text-white/70 font-medium">
              <li><a href="#" className="hover:text-accent transition-colors">Safety Standards</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">FAQs & Help</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Licensing Info</a></li>
              <li>
                <button onClick={() => navigateTo('shop')} className="hover:text-accent transition-colors cursor-pointer">
                  Store Catalog
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Input */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-primary uppercase tracking-wider font-display mb-4">Newsletter</h3>
            <p className="text-sm text-white/70 font-medium">
              Subscribe to get magical updates, new launches, and a **15% discount** coupon!
            </p>
            <form onSubmit={handleSubscribe} className="relative flex">
              <input
                type="email"
                placeholder="parents@email.com"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-2xl py-2.5 pl-4 pr-10 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-xl bg-primary text-white hover:bg-primary/95 transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </button>
            </form>
            {submitted && (
              <p className="text-xs font-semibold text-secondary animate-fade-in">
                ✨ Thank you! Check your inbox for magic codes.
              </p>
            )}
          </div>
        </div>

        {/* Contact Strip */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-white/50 font-semibold">
          <div className="flex items-center gap-2">
            <MapPin className="w-4.5 h-4.5 text-secondary" />
            <span>{storeConfig.contact.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4.5 h-4.5 text-primary" />
            <span>{storeConfig.contact.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4.5 h-4.5 text-accent" />
            <span>{storeConfig.contact.email}</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40 font-semibold">
          <p>© {new Date().getFullYear()} PlayVerse Inc. All rights reserved. Created for premium store owners.</p>
          
          {/* Payment Methods */}
          <div className="flex gap-2">
            {['💳 Visa', '💳 MasterCard', '💳 Amex', '🍎 ApplePay'].map((payment) => (
              <span key={payment} className="px-2 py-1 bg-white/5 rounded-md text-[10px] uppercase font-bold tracking-wider">
                {payment}
              </span>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
