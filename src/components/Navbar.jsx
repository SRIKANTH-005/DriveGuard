import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../config/storeConfig';
import { ShoppingBag, Search, ChevronDown, Menu, X, Sparkles, Percent } from 'lucide-react';

export default function Navbar() {
  const { cartItemsCount, setIsCartOpen, navigateTo } = useCart();
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Direct to shop and append search parameter in state or session
      sessionStorage.setItem('playverse_search', searchQuery);
      navigateTo('shop');
      // Dispatch a custom event to alert Shop component
      window.dispatchEvent(new Event('playverse_search_update'));
    }
  };

  const handleCategoryClick = (catId) => {
    sessionStorage.setItem('playverse_category', catId);
    navigateTo('shop');
    window.dispatchEvent(new Event('playverse_category_update'));
    setIsCategoryOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-white/40 shadow-sm transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo & Navigation */}
          <div className="flex items-center gap-6">
            {/* Logo */}
            <button
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2 text-2xl font-bold tracking-tight text-primary font-display cursor-pointer focus:outline-none"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-white shadow-md shadow-primary/30 transform hover:rotate-12 transition-transform">
                <Sparkles className="w-5 h-5 fill-current" />
              </span>
              <span className="bg-gradient-to-r from-primary via-accent2 to-secondary bg-clip-text text-transparent">
                {storeConfig.storeName}
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              <button
                onClick={() => navigateTo('home')}
                className="px-3 py-2 text-sm font-semibold rounded-lg text-text-dark/80 hover:text-primary transition-colors cursor-pointer"
              >
                Home
              </button>

              {/* Categories Dropdown Trigger */}
              <div className="relative">
                <button
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  onBlur={() => setTimeout(() => setIsCategoryOpen(false), 200)}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-lg text-text-dark/80 hover:text-primary transition-colors cursor-pointer"
                >
                  Categories
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`} />
                </button>

                {isCategoryOpen && (
                  <div className="absolute left-0 mt-2 w-56 rounded-2xl bg-white p-2 shadow-xl border border-bg-neutral/50 animate-fade-in z-50">
                    {storeConfig.categories.map((cat) => (
                      <button
                        key={cat.id}
                        onMouseDown={() => handleCategoryClick(cat.id)}
                        className="flex w-full items-center justify-between px-3 py-2 text-left text-sm font-medium rounded-xl hover:bg-bg-neutral text-text-dark transition-all"
                      >
                        {cat.name}
                        <span className="text-xs px-2 py-0.5 rounded-full bg-bg-neutral text-text-dark/60 font-semibold" style={{ borderLeft: `3px solid ${cat.color}` }}>
                          {cat.count}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  sessionStorage.removeItem('playverse_category');
                  sessionStorage.removeItem('playverse_search');
                  navigateTo('shop');
                  window.dispatchEvent(new Event('playverse_category_update'));
                }}
                className="px-3 py-2 text-sm font-semibold rounded-lg text-text-dark/80 hover:text-primary transition-colors cursor-pointer"
              >
                Shop All
              </button>
            </div>
          </div>

          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="hidden sm:flex flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="Search magic toys..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/60 border border-text-dark/10 rounded-2xl py-2 pl-4 pr-10 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-dark/40 hover:text-secondary cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>

          {/* Actions & Badge */}
          <div className="flex items-center gap-3">
            {/* Sale Badge */}
            <div className="flex items-center gap-1 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm animate-pulse">
              <Percent className="w-3.5 h-3.5" />
              <span>SALE</span>
            </div>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-2xl bg-white shadow-sm border border-text-dark/5 hover:border-secondary hover:text-secondary transition-all cursor-pointer"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent2 text-[10px] font-bold text-white shadow-md animate-bounce">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-white/50 text-text-dark transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-text-dark/5 bg-white p-4 animate-slide-down">
          <form onSubmit={handleSearchSubmit} className="relative mb-4">
            <input
              type="text"
              placeholder="Search magic toys..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-bg-neutral border border-text-dark/10 rounded-2xl py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-text-dark/40">
              <Search className="w-5 h-5" />
            </button>
          </form>

          <div className="flex flex-col gap-2 font-semibold">
            <button
              onClick={() => { navigateTo('home'); setIsMobileMenuOpen(false); }}
              className="w-full text-left py-2 px-3 rounded-xl hover:bg-bg-neutral text-text-dark transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => {
                sessionStorage.removeItem('playverse_category');
                sessionStorage.removeItem('playverse_search');
                navigateTo('shop');
                window.dispatchEvent(new Event('playverse_category_update'));
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 px-3 rounded-xl hover:bg-bg-neutral text-text-dark transition-colors"
            >
              Shop All
            </button>
            <div className="border-t border-text-dark/5 my-2"></div>
            <p className="text-xs font-bold text-text-dark/40 px-3 uppercase tracking-wider">Categories</p>
            {storeConfig.categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className="w-full text-left py-2.5 px-4 rounded-xl hover:bg-bg-neutral text-sm text-text-dark/80 transition-colors flex items-center justify-between"
              >
                {cat.name}
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }}></span>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
