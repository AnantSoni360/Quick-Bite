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
  const [tip, setTip] = useState(0);
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('quickbite_cart', JSON.stringify(items));
    if (items.length === 0) {
      setRestaurant(null);
      setAppliedCoupon(null);
      setTip(0);
      localStorage.removeItem('quickbite_cart_restaurant');
      localStorage.removeItem('quickbite_cart_coupon');
    } else {
      localStorage.setItem('quickbite_cart_restaurant', JSON.stringify(restaurant));
      if (appliedCoupon) {
        localStorage.setItem('quickbite_cart_coupon', JSON.stringify(appliedCoupon));
      }
    }
  }, [items, restaurant, appliedCoupon]);

  const addToCart = (food, selectedRestaurant, quantity = 1) => {
    const itemKey = food.cartItemId || `${food._id}-${food.instructions || ''}`;

    // Check if adding from another restaurant
    if (restaurant && restaurant._id !== selectedRestaurant._id) {
      const confirmChange = window.confirm(
        `Your cart contains items from "${restaurant.name}". Discard existing items and add from "${selectedRestaurant.name}"?`
      );
      if (!confirmChange) return false;
      setItems([{ ...food, quantity, foodId: food._id, cartItemId: itemKey }]);
      setRestaurant(selectedRestaurant);
      setAppliedCoupon(null);
      setTip(0);
      setIsCartOpen(true);
      return true;
    }

    if (!restaurant) {
      setRestaurant(selectedRestaurant);
    }

    setItems((prevItems) => {
      const existingIdx = prevItems.findIndex(
        (i) => (i.cartItemId || i.foodId) === itemKey || (!food.cartItemId && i.foodId === food._id && !i.instructions)
      );

      if (existingIdx >= 0) {
        const updated = [...prevItems];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity,
        };
        return updated;
      }

      return [
        ...prevItems,
        {
          ...food,
          quantity,
          foodId: food._id,
          cartItemId: itemKey,
        },
      ];
    });

    setIsCartOpen(true);
    return true;
  };

  const updateQuantity = (cartItemIdOrFoodId, delta) => {
    setItems((prevItems) => {
      return prevItems
        .map((i) => {
          const match = i.cartItemId === cartItemIdOrFoodId || i.foodId === cartItemIdOrFoodId;
          if (match) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (cartItemIdOrFoodId) => {
    setItems((prevItems) =>
      prevItems.filter((i) => i.cartItemId !== cartItemIdOrFoodId && i.foodId !== cartItemIdOrFoodId)
    );
  };

  const clearCart = () => {
    setItems([]);
    setRestaurant(null);
    setAppliedCoupon(null);
    setTip(0);
    setDeliveryInstructions('');
  };

  // Calculations
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const platformFee = items.length > 0 ? 5 : 0; // Flat ₹5 platform fee
  let deliveryCharge = items.length > 0 ? (subtotal > 500 ? 0 : 40) : 0;
  const tax = Math.round(subtotal * 0.05); // 5% GST

  let discount = 0;
  if (appliedCoupon && items.length > 0) {
    if (appliedCoupon.code === 'FREESHIP') {
      discount = deliveryCharge;
      deliveryCharge = 0;
    } else if (appliedCoupon.discountType === 'percentage') {
      discount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
      if (appliedCoupon.maxDiscount && discount > appliedCoupon.maxDiscount) {
        discount = appliedCoupon.maxDiscount;
      }
    } else {
      discount = Math.min(appliedCoupon.discountValue, subtotal);
    }
  }

  const grandTotal = Math.max(0, subtotal + deliveryCharge + platformFee + tax + tip - discount);
  const totalItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const applyCoupon = (coupon) => {
    if (subtotal < coupon.minOrderAmount) {
      throw new Error(`Minimum order amount of ₹${coupon.minOrderAmount} required for ${coupon.code}`);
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
        platformFee,
        deliveryCharge,
        tax,
        discount,
        tip,
        setTip,
        deliveryInstructions,
        setDeliveryInstructions,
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
