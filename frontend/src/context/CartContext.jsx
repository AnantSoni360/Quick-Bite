import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('quickbite_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [restaurant, setRestaurant] = useState(() => {
    const saved = localStorage.getItem('quickbite_cart_restaurant');
    return saved ? JSON.parse(saved) : null;
  });
  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    const saved = localStorage.getItem('quickbite_cart_coupon');
    return saved ? JSON.parse(saved) : null;
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('quickbite_cart', JSON.stringify(items));
    if (items.length === 0) {
      setRestaurant(null);
      setAppliedCoupon(null);
      localStorage.removeItem('quickbite_cart_restaurant');
      localStorage.removeItem('quickbite_cart_coupon');
    } else {
      localStorage.setItem('quickbite_cart_restaurant', JSON.stringify(restaurant));
      if (appliedCoupon) {
        localStorage.setItem('quickbite_cart_coupon', JSON.stringify(appliedCoupon));
      }
    }
  }, [items, restaurant, appliedCoupon]);

  const addToCart = (food, selectedRestaurant) => {
    // Check if adding from another restaurant
    if (restaurant && restaurant._id !== selectedRestaurant._id) {
      const confirmChange = window.confirm(
        `Your cart contains items from "${restaurant.name}". Discard existing items and add from "${selectedRestaurant.name}"?`
      );
      if (!confirmChange) return false;
      setItems([{ ...food, quantity: 1, foodId: food._id }]);
      setRestaurant(selectedRestaurant);
      setAppliedCoupon(null);
      setIsCartOpen(true);
      return true;
    }

    if (!restaurant) {
      setRestaurant(selectedRestaurant);
    }

    setItems((prevItems) => {
      const existing = prevItems.find((i) => i.foodId === food._id);
      if (existing) {
        return prevItems.map((i) =>
          i.foodId === food._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevItems, { ...food, quantity: 1, foodId: food._id }];
    });
    setIsCartOpen(true);
    return true;
  };

  const updateQuantity = (foodId, delta) => {
    setItems((prevItems) => {
      return prevItems
        .map((i) => {
          if (i.foodId === foodId) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (foodId) => {
    setItems((prevItems) => prevItems.filter((i) => i.foodId !== foodId));
  };

  const clearCart = () => {
    setItems([]);
    setRestaurant(null);
    setAppliedCoupon(null);
  };

  // Calculations
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryCharge = items.length > 0 ? (subtotal > 500 ? 0 : 40) : 0;
  const tax = Math.round(subtotal * 0.05); // 5% GST

  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
      if (appliedCoupon.maxDiscount && discount > appliedCoupon.maxDiscount) {
        discount = appliedCoupon.maxDiscount;
      }
    } else {
      discount = appliedCoupon.discountValue;
    }
  }

  const grandTotal = Math.max(0, subtotal + deliveryCharge + tax - discount);
  const totalItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const applyCoupon = (coupon) => {
    if (subtotal < coupon.minOrderAmount) {
      throw new Error(`Minimum order amount of ₹${coupon.minOrderAmount} required for this coupon`);
    }
    setAppliedCoupon(coupon);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        restaurant,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        deliveryCharge,
        tax,
        discount,
        grandTotal,
        totalItemCount,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
