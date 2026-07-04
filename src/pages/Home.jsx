import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../config/storeConfig';
import ToyViewer from '../components/3d/ToyViewer';
import { ShieldCheck, Truck, RotateCcw, HelpCircle, Star, ArrowRight, Sparkles, User, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

// 3D Tilt Card utility for premium hover tactile feel
function TiltCard({ children, className, onClick }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [scale, setScale] = useState(1);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Smooth angle bounds
    setRotateX(-y / 10);
    setRotateY(x / 10);
    setScale(1.03);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setScale(1);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
        transition: 'transform 0.15s ease-out',
        transformStyle: 'preserve-3d',
      }}
      className={`${className} cursor-pointer transition-all duration-300`}
    >
      <div style={{ transform: 'translateZ(20px)' }} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}

export default function Home() {
  const { addToCart, navigateTo } = useCart();
  const [heroModel, setHeroModel] = useState('space-rocket');
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const heroModelsList = [
    { id: 'space-rocket', label: '🚀 Rocket', color: '#6C5CE7', secColor: '#FF6B6B' },
    { id: 'toy-car', label: '🏎️ Racer', color: '#FF6B6B', secColor: '#FFD93D' },
    { id: 'building-blocks', label: '🧱 Blocks', color: '#4ECDC4', secColor: '#FF6B6B' },
    { id: 'toy-robot', label: '🤖 PlayBot', color: '#FFD93D', secColor: '#6C5CE7' },
  ];

  const handleAddToCartClick = (e, product) => {
    e.stopPropagation();
    addToCart(product, 1, product.ageRange);
    
    // Add-to-cart satisfying 3D micro-animation (confetti spray from top-right)
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { x: 0.92, y: 0.08 },
      colors: ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6C5CE7']
    });
  };

  const handleCategoryClick = (catId) => {
    sessionStorage.setItem('playverse_category', catId);
    navigateTo('shop');
    window.dispatchEvent(new Event('playverse_category_update'));
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSuccess(true);
      setNewsletterEmail('');
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.8 }
      });
      setTimeout(() => setNewsletterSuccess(false), 5000);
    }
  };

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Parent of 2",
      quote: "PlayVerse toys are phenomenal. The space rocket isn't just beautiful—it has survived countess rough crash landings in our sandbox and still looks pristine. The low-poly finish looks like designer art on the playroom shelf!",
      avatar: "👩‍👦"
    },
    {
      name: "Marcus Aurelius",
      role: "Kindergarten Teacher",
      quote: "The wooden blocks have been a classroom staple for months. The children are fascinated by the tactile weight and natural colors. Excellent for Montessori learning.",
      avatar: "👨‍🏫"
    },
    {
      name: "Elena Rostova",
      role: "Aunt & Toy Enthusiast",
      quote: "Shipping was incredibly fast. The robot toy was a huge hit at my nephew's birthday. I love that the materials are fully safety certified and toxic-free.",
      avatar: "👩‍💼"
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 lg:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-4 py-1.5 text-xs font-bold text-text-dark border border-accent/30 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-primary fill-current animate-spin" />
              <span>Next Generation Play Templates</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text-dark font-display leading-[1.1]">
              Unleash Safe & <br />
              <span className="text-primary bg-gradient-to-r from-primary to-accent2 bg-clip-text text-transparent">Creative Play</span> in 3D
            </h1>
            
            <p className="text-lg text-text-dark/70 font-medium max-w-lg mx-auto lg:mx-0">
              Beautifully crafted, non-toxic, and pedagogical toys. Spin, rotate, and explore our toys in 3D right on the page before ordering!
            </p>

            {/* Hero selector tabs */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-2">
              {heroModelsList.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setHeroModel(m.id)}
                  className={`px-4 py-2 text-xs font-bold rounded-2xl cursor-pointer shadow-sm border transition-all ${
                    heroModel === m.id
                      ? 'bg-white border-secondary text-secondary scale-105 shadow-md shadow-secondary/15'
                      : 'bg-white/40 border-text-dark/5 text-text-dark/60 hover:bg-white hover:text-text-dark'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button
                onClick={() => navigateTo('shop')}
                className="px-8 py-4 bg-primary text-white text-base font-bold rounded-2xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/35 hover:scale-102 hover:glow-primary transition-all cursor-pointer"
              >
                Explore Toy Catalog
              </button>
              <button
                onClick={() => handleCategoryClick('educational')}
                className="px-8 py-4 bg-white border border-text-dark/10 text-text-dark hover:border-secondary text-base font-bold rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                STEM & Learn Toys
              </button>
            </div>
          </motion.div>

          {/* Right 3D Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full h-[380px] sm:h-[450px] rounded-3xl bg-gradient-to-b from-white/80 to-bg-neutral/40 border border-white/50 shadow-inner relative overflow-hidden group"
          >
            <div className="absolute top-4 left-4 z-10 text-[10px] font-bold tracking-widest text-text-dark/30 uppercase select-none pointer-events-none">
              ✨ Drag mouse to rotate / Scroll to zoom
            </div>
            
            {/* Interactive Model Display */}
            <ToyViewer
              model3d={heroModel}
              color={heroModelsList.find(x => x.id === heroModel).color}
              secondaryColor={heroModelsList.find(x => x.id === heroModel).secColor}
              autoRotate={true}
              interactive={true}
              height="100%"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. Category showcase grid (6 tiles) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-10">
          <h2 className="text-3xl font-bold font-display text-text-dark">Shop by Category</h2>
          <p className="text-sm font-medium text-text-dark/50">Explore carefully configured developmental toys grouped for early imagination.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {storeConfig.categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.05 }}
              className="h-full"
            >
              <TiltCard
                onClick={() => handleCategoryClick(cat.id)}
                className="h-full bg-white rounded-3xl p-6 border border-text-dark/5 shadow-sm text-center flex flex-col justify-between items-center gap-3 relative overflow-hidden"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 left-0 w-full h-2" style={{ backgroundColor: cat.color }} />
                
                {/* Representation emoji */}
                <span className="text-3.5xl mt-3 filter drop-shadow">
                  {cat.id === "building-blocks" && "🧱"}
                  {cat.id === "dolls-figures" && "🧸"}
                  {cat.id === "outdoor" && "⚽"}
                  {cat.id === "educational" && "🔬"}
                  {cat.id === "puzzles" && "🧩"}
                  {cat.id === "ride-ons" && "🏎️"}
                </span>

                <div>
                  <h3 className="font-bold text-text-dark font-display text-sm leading-tight">
                    {cat.name}
                  </h3>
                  <span className="text-[10px] font-bold text-text-dark/40 mt-1 block">
                    {cat.count} items
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Featured Products Grid (min 8 products) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-10">
          <div className="text-center sm:text-left space-y-2">
            <h2 className="text-3xl font-bold font-display text-text-dark">Bestselling Magic</h2>
            <p className="text-sm font-medium text-text-dark/50">Our highly sought-after designs parents trust most.</p>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="flex items-center gap-2 text-sm font-bold text-accent2 hover:text-primary transition-colors cursor-pointer group"
          >
            View All Toys
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {storeConfig.products.map((product, index) => {
            const categoryData = storeConfig.categories.find(c => c.id === product.category);
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: (index % 4) * 0.05 }}
                onClick={() => navigateTo('product', product.id)}
                className="bg-white rounded-3xl border border-text-dark/5 shadow-sm p-4 cursor-pointer hover:shadow-lg transition-shadow relative group flex flex-col justify-between"
              >
                {/* Badges / Category styling */}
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

                {/* Model representation snapshot */}
                <div className="w-full h-48 bg-bg-neutral/40 rounded-2xl flex items-center justify-center relative overflow-hidden group-hover:bg-bg-neutral/70 transition-colors">
                  <span className="text-7xl filter drop-shadow transform group-hover:scale-115 transition-transform duration-300">
                    {product.model3d === 'toy-car' && '🏎️'}
                    {product.model3d === 'building-blocks' && '🧱'}
                    {product.model3d === 'space-rocket' && '🚀'}
                    {product.model3d === 'toy-robot' && '🤖'}
                  </span>
                  
                  {/* Subtle 3D Tag */}
                  <span className="absolute bottom-3 right-3 text-[9px] font-bold bg-white/70 backdrop-blur px-2 py-0.5 rounded-lg border border-text-dark/5 text-text-dark/50">
                    3D Model
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-2 mt-4 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Category Label */}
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
                    <span className="text-lg font-black text-primary font-display">${product.price.toFixed(2)}</span>
                    <button
                      onClick={(e) => handleAddToCartClick(e, product)}
                      className="px-4 py-2 bg-secondary text-white text-xs font-bold rounded-xl shadow-sm hover:shadow hover:scale-103 hover:bg-secondary/95 transition-all cursor-pointer flex items-center gap-1"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. Trust Badges section */}
      <section className="bg-white py-16 border-y border-text-dark/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Safety Certified",
                desc: "100% non-toxic, eco-friendly wooden crafts conforming to global ASTM F963 standards.",
                color: "text-primary bg-primary/10"
              },
              {
                icon: Truck,
                title: "Free Fast Shipping",
                desc: "Expedited shipping free on all US orders above $50. Tracked shipping right to your door.",
                color: "text-secondary bg-secondary/10"
              },
              {
                icon: RotateCcw,
                title: "Easy 30-Day Returns",
                desc: "Unopened toys can be returned for full refunds within 30 days. Pre-paid shipping label.",
                color: "text-accent2 bg-accent2/10"
              },
              {
                icon: HelpCircle,
                title: "24/7 Parent Support",
                desc: "Help is always one click away. Live support from real moms and dads on our help desk.",
                color: "text-accent bg-accent/20"
              }
            ].map((badge, idx) => (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-bg-neutral/40 transition-colors"
              >
                <div className={`p-3 rounded-2xl shrink-0 ${badge.color}`}>
                  <badge.icon className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-text-dark text-base font-display">{badge.title}</h3>
                  <p className="text-xs font-semibold text-text-dark/50 leading-relaxed">{badge.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials Carousel */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="bg-secondary/10 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-inner text-center space-y-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary text-white font-display text-2xl">
            ”
          </div>
          
          <h2 className="text-2xl font-bold font-display text-text-dark">What Parents Say</h2>

          <div className="min-h-[120px] flex items-center justify-center max-w-2xl mx-auto">
            <motion.p
              key={testimonialIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-base md:text-lg font-medium text-text-dark/85 italic leading-relaxed"
            >
              "{testimonials[testimonialIndex].quote}"
            </motion.p>
          </div>

          <div className="flex flex-col items-center justify-center gap-2">
            <span className="text-3xl filter drop-shadow">{testimonials[testimonialIndex].avatar}</span>
            <div className="text-sm font-bold text-text-dark">{testimonials[testimonialIndex].name}</div>
            <div className="text-xs font-semibold text-text-dark/40">{testimonials[testimonialIndex].role}</div>
          </div>

          {/* Bullet points selector */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setTestimonialIndex(i)}
                className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${
                  testimonialIndex === i ? 'bg-secondary w-6' : 'bg-secondary/35'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Newsletter Signup Container */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-accent2 to-primary rounded-[32px] p-8 md:p-14 text-white shadow-xl relative overflow-hidden">
          {/* Playful Floating Circles background */}
          <div className="absolute top-[-30px] right-[-30px] w-64 h-64 rounded-full bg-white/10 blur-xl pointer-events-none" />
          <div className="absolute bottom-[-30px] left-[-30px] w-64 h-64 rounded-full bg-white/10 blur-xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center relative z-10">
            {/* Left Texts */}
            <div className="lg:col-span-3 space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold font-display leading-tight">
                Unlock 15% Off Your Next Magic Toy Delivery!
              </h2>
              <p className="text-sm md:text-base text-white/80 font-medium max-w-md">
                Subscribe to our PlayVerse letters. Get exclusive discounts, child safety guidelines, and early access to restocks.
              </p>
            </div>
            
            {/* Right Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="parent@playverse.com"
                  value={newsletterEmail}
                  required
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 bg-white rounded-2xl px-4 py-3.5 text-sm text-text-dark focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent shadow-md"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-accent text-text-dark text-sm font-extrabold rounded-2xl shadow-md hover:bg-accent/90 hover:scale-102 transition-all cursor-pointer"
                >
                  Join Club
                </button>
              </form>
              {newsletterSuccess && (
                <p className="text-xs font-bold text-accent mt-3 animate-bounce">
                  🎉 Welcome aboard! Your 15% coupon is orbiting to your inbox!
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
