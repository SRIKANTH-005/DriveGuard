import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../config/storeConfig';
import { Star, ShoppingBag, SlidersHorizontal, Trash2, Search, ArrowUpDown } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Shop() {
  const { addToCart, navigateTo } = useCart();
  
  // Filter States
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAge, setSelectedAge] = useState('all');
  const [maxPrice, setMaxPrice] = useState(80);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  
  // Mobile filter drawer state
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Read search & category selections on load or on event notification
  const syncFiltersFromStorage = () => {
    const storedCat = sessionStorage.getItem('playverse_category');
    if (storedCat) {
      setSelectedCategory(storedCat);
    } else {
      setSelectedCategory('all');
    }

    const storedSearch = sessionStorage.getItem('playverse_search');
    if (storedSearch) {
      setSearchQuery(storedSearch);
    } else {
      setSearchQuery('');
    }
  };

  useEffect(() => {
    syncFiltersFromStorage();

    window.addEventListener('playverse_category_update', syncFiltersFromStorage);
    window.addEventListener('playverse_search_update', syncFiltersFromStorage);

    return () => {
      window.removeEventListener('playverse_category_update', syncFiltersFromStorage);
      window.removeEventListener('playverse_search_update', syncFiltersFromStorage);
    };
  }, []);

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product, 1, product.ageRange);
    
    // Confetti pop on add
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { x: 0.92, y: 0.08 },
      colors: ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6C5CE7']
    });
  };

  const handleClearFilters = () => {
    sessionStorage.removeItem('playverse_category');
    sessionStorage.removeItem('playverse_search');
    setSelectedCategory('all');
    setSelectedAge('all');
    setMaxPrice(80);
    setSearchQuery('');
    setSortBy('featured');
  };

  // Filter products logic
  const filteredProducts = storeConfig.products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesAge = selectedAge === 'all' || product.ageRange === selectedAge;
    const matchesPrice = product.price <= maxPrice;
    
    const matchesSearch =
      !searchQuery.trim() ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesAge && matchesPrice && matchesSearch;
  });

  // Sort products logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.price - b.price;
    }
    if (sortBy === 'price-high') {
      return b.price - a.price;
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    // Default or 'featured'
    return b.reviewsCount - a.reviewsCount;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Title */}
      <div className="mb-8 text-center sm:text-left space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold font-display text-text-dark">Explore the Playverse</h1>
        <p className="text-sm font-medium text-text-dark/50">Filtered by expert parents for safe, developmental growth.</p>
      </div>

      {/* Sorting bar & Mobile filters trigger */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white border border-text-dark/5 rounded-3xl p-4 gap-4 mb-6 shadow-sm">
        
        {/* Active items counter */}
        <div className="text-sm font-bold text-text-dark/60">
          Showing <span className="text-primary">{sortedProducts.length}</span> toys
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="lg:hidden flex items-center gap-1.5 px-4 py-2.5 bg-bg-neutral text-text-dark text-xs font-bold rounded-xl border border-text-dark/5 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>

          {/* Sort Selection */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-text-dark/40" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-bg-neutral border border-text-dark/5 rounded-xl px-3 py-2 text-xs font-bold text-text-dark focus:outline-none focus:ring-2 focus:ring-secondary/50"
            >
              <option value="featured">Featured Match</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block space-y-6 bg-white p-6 rounded-3xl border border-text-dark/5 shadow-sm h-fit">
          <div className="flex items-center justify-between border-b border-bg-neutral pb-4">
            <h3 className="font-bold font-display text-text-dark text-base">Filter Options</h3>
            <button
              onClick={handleClearFilters}
              className="flex items-center gap-1 text-[11px] font-bold text-red-400 hover:text-red-500 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>

          {/* Search bar inside filters */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-text-dark/40 uppercase tracking-widest">Search</label>
            <div className="relative flex">
              <input
                type="text"
                placeholder="Keywords..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  sessionStorage.setItem('playverse_search', e.target.value);
                }}
                className="w-full bg-bg-neutral border border-text-dark/5 rounded-2xl py-2 pl-3 pr-8 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-secondary/40"
              />
              <Search className="w-4.5 h-4.5 text-text-dark/30 absolute right-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-text-dark/40 uppercase tracking-widest">Category</label>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => { setSelectedCategory('all'); sessionStorage.removeItem('playverse_category'); }}
                className={`w-full text-left text-xs font-semibold px-3 py-2 rounded-xl transition-all cursor-pointer ${
                  selectedCategory === 'all' ? 'bg-secondary text-white shadow-sm' : 'hover:bg-bg-neutral text-text-dark/80'
                }`}
              >
                All Categories
              </button>
              {storeConfig.categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setSelectedCategory(cat.id); sessionStorage.setItem('playverse_category', cat.id); }}
                  className={`w-full text-left text-xs font-semibold px-3 py-2 rounded-xl transition-all cursor-pointer flex items-center justify-between ${
                    selectedCategory === cat.id ? 'bg-secondary text-white shadow-sm' : 'hover:bg-bg-neutral text-text-dark/80'
                  }`}
                >
                  {cat.name}
                  <span className={`w-1.5 h-1.5 rounded-full ${selectedCategory === cat.id ? 'bg-white' : ''}`} style={{ backgroundColor: selectedCategory === cat.id ? '#FFF' : cat.color }}></span>
                </button>
              ))}
            </div>
          </div>

          {/* Age range */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-text-dark/40 uppercase tracking-widest">Age Group</label>
            <div className="flex flex-wrap gap-1.5">
              {storeConfig.ageRanges.map((age) => (
                <button
                  key={age.id}
                  onClick={() => setSelectedAge(age.id)}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                    selectedAge === age.id
                      ? 'bg-accent2 border-accent2 text-white shadow-sm'
                      : 'bg-white border-text-dark/5 text-text-dark hover:bg-bg-neutral'
                  }`}
                >
                  {age.label}
                </button>
              ))}
            </div>
          </div>

          {/* Price slide */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-text-dark/40 uppercase tracking-widest">Max Price</label>
              <span className="text-xs font-extrabold text-primary font-display">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="15"
              max="80"
              step="5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1.5 bg-bg-neutral rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-[10px] text-text-dark/30 font-bold">
              <span>$15</span>
              <span>$80</span>
            </div>
          </div>

        </aside>

        {/* Mobile Filters Modal */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 flex items-end justify-center lg:hidden">
            <div onClick={() => setShowMobileFilters(false)} className="fixed inset-0 bg-text-dark/40 backdrop-blur-xs" />
            <div className="relative z-10 w-full max-h-[85vh] bg-white rounded-t-[32px] p-6 overflow-y-auto space-y-6 animate-slide-up shadow-2xl">
              <div className="flex items-center justify-between border-b border-bg-neutral pb-4">
                <h3 className="font-bold font-display text-text-dark text-lg">Filters</h3>
                <div className="flex items-center gap-4">
                  <button onClick={handleClearFilters} className="text-xs font-bold text-red-400">Clear All</button>
                  <button onClick={() => setShowMobileFilters(false)} className="text-xs font-bold text-secondary">Apply</button>
                </div>
              </div>

              {/* Mobile Search */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-dark/40 uppercase tracking-widest">Search</label>
                <input
                  type="text"
                  placeholder="Keywords..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); sessionStorage.setItem('playverse_search', e.target.value); }}
                  className="w-full bg-bg-neutral border border-text-dark/5 rounded-2xl py-3 px-4 text-xs font-semibold focus:outline-none focus:ring-2"
                />
              </div>

              {/* Mobile Categories */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-dark/40 uppercase tracking-widest">Category</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => { setSelectedCategory('all'); sessionStorage.removeItem('playverse_category'); }}
                    className={`px-3 py-2 text-xs font-semibold rounded-xl border ${
                      selectedCategory === 'all' ? 'bg-secondary text-white' : 'bg-bg-neutral border-transparent text-text-dark'
                    }`}
                  >
                    All Categories
                  </button>
                  {storeConfig.categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => { setSelectedCategory(cat.id); sessionStorage.setItem('playverse_category', cat.id); }}
                      className={`px-3 py-2 text-xs font-semibold rounded-xl border ${
                        selectedCategory === cat.id ? 'bg-secondary text-white' : 'bg-bg-neutral border-transparent text-text-dark'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Age */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-dark/40 uppercase tracking-widest">Age Group</label>
                <div className="flex flex-wrap gap-2">
                  {storeConfig.ageRanges.map((age) => (
                    <button
                      key={age.id}
                      onClick={() => setSelectedAge(age.id)}
                      className={`px-3 py-2 text-xs font-semibold rounded-xl border ${
                        selectedAge === age.id ? 'bg-accent2 text-white' : 'bg-bg-neutral border-transparent text-text-dark'
                      }`}
                    >
                      {age.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Price */}
              <div className="space-y-2 pb-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-text-dark/40 uppercase tracking-widest">Max Price</label>
                  <span className="text-sm font-extrabold text-primary font-display">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="80"
                  step="5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-2 bg-bg-neutral rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <main className="lg:col-span-3">
          {sortedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-20 bg-white rounded-3xl border border-text-dark/5 shadow-sm gap-4">
              <span className="text-6xl filter drop-shadow">🔍</span>
              <div>
                <h3 className="text-xl font-bold font-display text-text-dark">No magic found</h3>
                <p className="text-sm text-text-dark/50 mt-1 max-w-xs mx-auto">
                  Try clearing filters or adjusting your search bounds to discover other play concepts!
                </p>
              </div>
              <button
                onClick={handleClearFilters}
                className="px-6 py-3 bg-secondary text-white text-xs font-bold rounded-2xl shadow-md hover:scale-102 transition-transform cursor-pointer"
              >
                Reset Filter Choices
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedProducts.map((product) => {
                const categoryData = storeConfig.categories.find(c => c.id === product.category);
                return (
                  <div
                    key={product.id}
                    onClick={() => navigateTo('product', product.id)}
                    className="bg-white rounded-3xl border border-text-dark/5 shadow-sm p-4 cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative group flex flex-col justify-between"
                  >
                    {/* Badges */}
                    <div className="flex items-center justify-between gap-2 absolute top-6 left-6 right-6 z-10 pointer-events-none">
                      <span className="text-[9px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-full bg-accent2 text-white shadow-sm">
                        Age {product.ageRange}
                      </span>
                      {product.badge && (
                        <span className="text-[9px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-full bg-accent text-text-dark shadow-sm">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    {/* Snapshot representation */}
                    <div className="w-full h-44 bg-bg-neutral/40 rounded-2xl flex items-center justify-center relative overflow-hidden group-hover:bg-bg-neutral/65 transition-colors">
                      <span className="text-6.5xl filter drop-shadow transform group-hover:scale-115 transition-transform duration-300">
                        {product.model3d === 'toy-car' && '🏎️'}
                        {product.model3d === 'building-blocks' && '🧱'}
                        {product.model3d === 'space-rocket' && '🚀'}
                        {product.model3d === 'toy-robot' && '🤖'}
                      </span>
                      
                      <span className="absolute bottom-2 right-2 text-[9px] font-bold bg-white/70 backdrop-blur px-1.5 py-0.5 rounded-lg border border-text-dark/5 text-text-dark/50">
                        3D View
                      </span>
                    </div>

                    {/* Details */}
                    <div className="space-y-2 mt-4 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-text-dark/30 uppercase tracking-widest">
                          {categoryData ? categoryData.name : 'Toy'}
                        </span>
                        <h3 className="font-bold text-text-dark text-base font-display leading-tight line-clamp-1">
                          {product.name}
                        </h3>

                        {/* Star Rating */}
                        <div className="flex items-center gap-1 mt-1 text-accent">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-xs font-bold text-text-dark/70">{product.rating}</span>
                          <span className="text-xs text-text-dark/30 font-medium">({product.reviewsCount})</span>
                        </div>
                      </div>

                      {/* Pricing / Add to Cart */}
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-base font-black text-primary font-display">${product.price.toFixed(2)}</span>
                        <button
                          onClick={(e) => handleAddToCart(e, product)}
                          className="px-3.5 py-2 bg-secondary text-white text-[11px] font-bold rounded-xl shadow-sm hover:shadow hover:scale-103 transition-all cursor-pointer flex items-center gap-1"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>

      </div>
    </div>
  );
}
