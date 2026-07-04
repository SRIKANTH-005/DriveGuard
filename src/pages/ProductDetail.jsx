import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../config/storeConfig';
import ToyViewer from '../components/3d/ToyViewer';
import { Star, ShoppingBag, Plus, Minus, Shield, Sparkles, Check, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ProductDetail() {
  const { selectedProductId, addToCart, navigateTo } = useCart();
  const [product, setProduct] = useState(null);

  // Customization States for the 3D model
  const [selectedColor, setSelectedColor] = useState('#FF6B6B');
  const [selectedSecondaryColor, setSelectedSecondaryColor] = useState('#FFD93D');
  const [quantity, setQuantity] = useState(1);
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('');

  // Find product by id from config
  useEffect(() => {
    if (selectedProductId) {
      const found = storeConfig.products.find((p) => p.id === selectedProductId);
      if (found) {
        setProduct(found);
        // Default customize colors based on product
        if (found.model3d === 'toy-car') {
          setSelectedColor('#FF6B6B');
          setSelectedSecondaryColor('#FFD93D');
        } else if (found.model3d === 'building-blocks') {
          setSelectedColor('#4ECDC4');
          setSelectedSecondaryColor('#FF6B6B');
        } else if (found.model3d === 'space-rocket') {
          setSelectedColor('#6C5CE7');
          setSelectedSecondaryColor('#FF6B6B');
        } else {
          setSelectedColor('#FFD93D');
          setSelectedSecondaryColor('#6C5CE7');
        }
        setSelectedAgeGroup(found.ageRange);
        setQuantity(1);
      }
    }
  }, [selectedProductId]);

  if (!product) {
    return (
      <div className="flex h-96 flex-col items-center justify-center text-center gap-4">
        <span className="text-4xl animate-bounce">🎈</span>
        <h2 className="text-xl font-bold font-display text-text-dark">Toy not found</h2>
        <button onClick={() => navigateTo('shop')} className="px-6 py-2 bg-secondary text-white rounded-xl">
          Back to Shop
        </button>
      </div>
    );
  }

  // Pre-configured custom color swatches
  const colorSwatches = [
    { hex: '#FF6B6B', name: 'Coral Red' },
    { hex: '#4ECDC4', name: 'Turquoise' },
    { hex: '#FFD93D', name: 'Sunshine Yellow' },
    { hex: '#6C5CE7', name: 'Playful Violet' },
    { hex: '#2D2A26', name: 'Soft Charcoal' }
  ];

  const handleIncrement = () => setQuantity((q) => q + 1);
  const handleDecrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    // Add product to cart with custom selected properties
    const customizedProduct = {
      ...product,
      // Pass customizable colors to display correctly in lists if needed,
      // or we just save details in cart item
    };
    addToCart(customizedProduct, quantity, selectedAgeGroup);

    // Add to cart confetti spray
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { x: 0.92, y: 0.08 },
      colors: [selectedColor, selectedSecondaryColor, '#4ECDC4', '#6C5CE7']
    });
  };

  // Find related products (exclude current)
  const relatedProducts = storeConfig.products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => navigateTo('shop')}
          className="inline-flex items-center gap-2 text-xs font-bold text-text-dark/60 hover:text-primary transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4.5 h-4.5 transform group-hover:-translate-x-1 transition-transform" />
          <span>Back to Toy Catalog</span>
        </button>
      </div>

      {/* Main product configuration grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Left: Interactive 3D Model Display */}
        <div className="space-y-4">
          <div className="w-full h-[400px] sm:h-[480px] rounded-3xl bg-gradient-to-b from-white/95 to-bg-neutral/40 border border-white/60 shadow-inner relative overflow-hidden">
            <div className="absolute top-4 left-4 z-10 text-[10px] font-bold tracking-widest text-text-dark/30 uppercase pointer-events-none select-none">
              ✨ Orbit Rotate (Drag) / Zoom (Scroll)
            </div>

            <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-white/70 backdrop-blur px-2.5 py-1 rounded-xl border border-text-dark/5 text-[9px] font-bold text-secondary">
              <Sparkles className="w-3 h-3 fill-current animate-spin" />
              <span>Interactive 3D Demo</span>
            </div>

            <ToyViewer
              model3d={product.model3d}
              color={selectedColor}
              secondaryColor={selectedSecondaryColor}
              autoRotate={false} // Disable auto rotate so customizer is easy to inspect
              interactive={true}
              height="100%"
            />
          </div>
          
          <div className="text-center text-xs font-semibold text-text-dark/40 italic">
            This is a real-time low-poly 3D render. Drag to examine quality, joints, and angles.
          </div>
        </div>

        {/* Right: Customization Controls & Specs */}
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-accent2/10 px-3.5 py-1 text-xs font-bold text-accent2 border border-accent2/10">
              {storeConfig.categories.find(c => c.id === product.category)?.name}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold font-display text-text-dark leading-tight">
              {product.name}
            </h1>
            
            {/* Reviews / Price */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4.5 h-4.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-text-dark/10'}`} />
                ))}
                <span className="text-xs font-bold text-text-dark/70 ml-1.5">{product.rating}</span>
                <span className="text-xs text-text-dark/30 font-medium">({product.reviewsCount} verified reviews)</span>
              </div>
              <span className="text-xs font-bold text-emerald-400">● In Stock & Certified</span>
            </div>

            <div className="text-3xl font-black text-primary font-display">
              ${product.price.toFixed(2)}
            </div>
          </div>

          <hr className="border-bg-neutral" />

          {/* Description */}
          <p className="text-sm text-text-dark/70 leading-relaxed font-medium">
            {product.description}
          </p>

          {/* Interactive 3D Color Customizer Swatches */}
          <div className="space-y-4 bg-bg-neutral/30 border border-text-dark/5 p-5 rounded-2xl">
            <h3 className="text-xs font-bold text-text-dark/40 uppercase tracking-widest flex items-center gap-1">
              <span>🎨 Paint Customizer</span>
              <span className="text-[10px] lowercase text-secondary">(customizes 3D view)</span>
            </h3>

            {/* Primary Paint */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-text-dark/75 block">Body Paint color:</span>
              <div className="flex gap-2.5">
                {colorSwatches.map((c) => (
                  <button
                    key={`p-${c.hex}`}
                    onClick={() => setSelectedColor(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`w-8 h-8 rounded-full border shadow-sm transition-all cursor-pointer flex items-center justify-center text-white ${
                      selectedColor === c.hex
                        ? 'ring-2 ring-offset-2 ring-secondary scale-110'
                        : 'border-white/50 hover:scale-105'
                    }`}
                    aria-label={`Set body color to ${c.name}`}
                  >
                    {selectedColor === c.hex && <Check className="w-4.5 h-4.5 filter drop-shadow" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Secondary Accent Paint */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-text-dark/75 block">Trim Accent color:</span>
              <div className="flex gap-2.5">
                {colorSwatches.map((c) => (
                  <button
                    key={`s-${c.hex}`}
                    onClick={() => setSelectedSecondaryColor(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`w-8 h-8 rounded-full border shadow-sm transition-all cursor-pointer flex items-center justify-center text-white ${
                      selectedSecondaryColor === c.hex
                        ? 'ring-2 ring-offset-2 ring-secondary scale-110'
                        : 'border-white/50 hover:scale-105'
                    }`}
                    aria-label={`Set accent color to ${c.name}`}
                  >
                    {selectedSecondaryColor === c.hex && <Check className="w-4.5 h-4.5 filter drop-shadow" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Size / Age selector */}
          <div className="space-y-2.5">
            <span className="text-xs font-bold text-text-dark/40 uppercase tracking-widest block">Pedagogical Age Group</span>
            <div className="flex gap-2">
              {['0-2', '3-5', '6-8', '9+'].map((age) => (
                <button
                  key={age}
                  onClick={() => setSelectedAgeGroup(age)}
                  className={`px-4 py-2.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                    selectedAgeGroup === age
                      ? 'bg-accent2 border-accent2 text-white shadow-md'
                      : 'bg-white border-text-dark/5 text-text-dark hover:bg-bg-neutral'
                  }`}
                >
                  {age} years
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Buy buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            {/* Stepper */}
            <div className="flex items-center justify-between bg-white border border-text-dark/5 rounded-2xl p-1.5 w-full sm:w-auto">
              <button
                onClick={handleDecrement}
                className="p-2.5 hover:bg-bg-neutral text-text-dark/65 hover:text-text-dark rounded-xl transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-5 font-bold text-sm text-text-dark min-w-[40px] text-center select-none">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="p-2.5 hover:bg-bg-neutral text-text-dark/65 hover:text-text-dark rounded-xl transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Add to Cart button */}
            <button
              onClick={handleAddToCart}
              className="flex-1 w-full flex items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-white font-extrabold text-sm shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/35 hover:scale-101 hover:glow-primary transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              <span>Add customized toy to Cart</span>
            </button>
          </div>

          {/* Extra features / Safety guarantee */}
          <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-xs font-semibold text-emerald-800">
            <Shield className="w-5 h-5 text-emerald-500 shrink-0" />
            <span>PlayVerse Parent Guarantee: Toxic-free birch wood certified organically painted. Safe for child hand/mouth interaction.</span>
          </div>

        </div>

      </div>

      <hr className="border-bg-neutral" />

      {/* Specifications list & extra details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <h2 className="text-xl font-bold font-display text-text-dark">Specifications</h2>
          <ul className="space-y-2 text-sm text-text-dark/70 font-semibold list-disc list-inside">
            {product.specs.map((spec, i) => (
              <li key={i}>{spec}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-bold font-display text-text-dark">Key Highlights</h2>
          <ul className="space-y-2 text-sm text-text-dark/70 font-semibold list-disc list-inside">
            {product.features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>

      <hr className="border-bg-neutral" />

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold font-display text-text-dark">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => navigateTo('product', p.id)}
                className="bg-white rounded-3xl border border-text-dark/5 shadow-sm p-4 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all relative group flex flex-col justify-between"
              >
                <span className="text-[9px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-full bg-accent2 text-white shadow-sm absolute top-6 left-6 z-10">
                  Age {p.ageRange}
                </span>

                <div className="w-full h-36 bg-bg-neutral/40 rounded-2xl flex items-center justify-center overflow-hidden">
                  <span className="text-5xl filter drop-shadow transform group-hover:scale-110 transition-transform duration-300">
                    {p.model3d === 'toy-car' && '🏎️'}
                    {p.model3d === 'building-blocks' && '🧱'}
                    {p.model3d === 'space-rocket' && '🚀'}
                    {p.model3d === 'toy-robot' && '🤖'}
                  </span>
                </div>

                <div className="space-y-1 mt-3">
                  <h3 className="font-bold text-text-dark text-sm font-display leading-tight line-clamp-1">
                    {p.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-black text-primary font-display">${p.price.toFixed(2)}</span>
                    <span className="text-[10px] text-text-dark/40 font-bold">★ {p.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
