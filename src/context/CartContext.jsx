import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Hash Routing State
  const [page, setPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);

  // Sync state with location hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#product-')) {
        const id = hash.replace('#product-', '');
        setPage('product');
        setSelectedProductId(id);
        window.scrollTo(0, 0);
      } else if (hash === '#shop') {
        setPage('shop');
        window.scrollTo(0, 0);
      } else if (hash === '#checkout') {
        setPage('checkout');
        window.scrollTo(0, 0);
      } else {
        setPage('home');
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Handle initial load hash
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (targetPage, productId = null) => {
    if (targetPage === 'product' && productId) {
      window.location.hash = `#product-${productId}`;
    } else if (targetPage === 'shop') {
      window.location.hash = '#shop';
    } else if (targetPage === 'checkout') {
      window.location.hash = '#checkout';
    } else {
      window.location.hash = '#home';
    }
  };

  const addToCart = (product, quantity = 1, ageRange = '3-5') => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.ageRange === ageRange
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, quantity, ageRange }];
      }
    });
    
    // Automatically slide open cart drawer on add
    setIsCartOpen(true);
  };

  const updateQuantity = (productId, ageRange, amount) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId && item.ageRange === ageRange) {
            const newQty = item.quantity + amount;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const removeFromCart = (productId, ageRange) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.product.id === productId && item.ageRange === ageRange))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartItemsCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        page,
        selectedProductId,
        navigateTo,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
