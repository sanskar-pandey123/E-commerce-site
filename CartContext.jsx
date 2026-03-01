import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  /* ---------------- CART (PERSISTENT) ---------------- */
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    setCart((prev) => {
      const exist = prev.find((x) => x.id === item.id);
      if (exist) {
        return prev.map((x) =>
          x.id === item.id ? { ...x, qty: (x.qty || 1) + 1 } : x
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((x) => x.id !== id));
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: (item.qty || 1) + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  /* ---------------- SAVE FOR LATER ---------------- */
  const [saved, setSaved] = useState(
    JSON.parse(localStorage.getItem("saved")) || []
  );

  const saveForLater = (id) => {
    const product = cart.find((x) => x.id === id);
    if (product) {
      const updatedSaved = [...saved, product];
      const updatedCart = cart.filter((x) => x.id !== id);

      setSaved(updatedSaved);
      setCart(updatedCart);

      localStorage.setItem("saved", JSON.stringify(updatedSaved));
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    }
  };

  /* ---------------- BUY NOW ---------------- */
  const [buyNowItem, setBuyNowItem] = useState(
    JSON.parse(localStorage.getItem("buyNowItem")) || null
  );

  const handleBuyNow = (item) => {
    setBuyNowItem(item);
    localStorage.setItem("buyNowItem", JSON.stringify(item));
  };

  const clearBuyNow = () => {
    setBuyNowItem(null);
    localStorage.removeItem("buyNowItem");
  };

  /* ---------------- ORDER DATA ---------------- */
  const [orderData, setOrderData] = useState(
    JSON.parse(localStorage.getItem("orderData")) || null
  );

  useEffect(() => {
    if (orderData) {
      localStorage.setItem("orderData", JSON.stringify(orderData));
    }
  }, [orderData]);

  /* ---------------- ALL ORDERS ---------------- */
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  );

  const addOrder = (order) => {
    const updated = [order, ...orders];
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        saveForLater,

        buyNowItem,
        handleBuyNow,
        clearBuyNow,

        orderData,
        setOrderData,

        orders,
        addOrder,

        saved,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
