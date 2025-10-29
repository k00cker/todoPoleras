"use client";
import { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM":
      const existingItemIndex = state.items.findIndex(
        (item) =>
          item.id === action.payload.id &&
          JSON.stringify(item.variantes) ===
            JSON.stringify(action.payload.variantes)
      );

      if (existingItemIndex > -1) {
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex].cantidad += action.payload.cantidad;
        return { ...state, items: updatedItems };
      }

      return { ...state, items: [...state.items, action.payload] };

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.cartId !== action.payload),
      };

    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map((item) =>
          item.cartId === action.payload.cartId
            ? { ...item, cantidad: action.payload.cantidad }
            : item
        ),
      };

    case "CLEAR_CART":
      return { ...state, items: [] };

    case "LOAD_CART":
      return { ...state, items: action.payload };

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      dispatch({ type: "LOAD_CART", payload: JSON.parse(savedCart) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = (producto, cantidad, variantes) => {
    const cartItem = {
      id: producto.id,
      cartId: `${producto.id}-${JSON.stringify(variantes)}-${Date.now()}`,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagenes?.[0],
      cantidad,
      variantes,
      stock: producto.stock,
    };
    dispatch({ type: "ADD_ITEM", payload: cartItem });
  };

  const removeFromCart = (cartId) => {
    dispatch({ type: "REMOVE_ITEM", payload: cartId });
  };

  const updateQuantity = (cartId, cantidad) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { cartId, cantidad } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const getTotalItems = () => {
    return state.items.reduce((total, item) => total + item.cantidad, 0);
  };

  const getTotalPrice = () => {
    return state.items.reduce(
      (total, item) => total + item.precio * item.cantidad,
      0
    );
  };

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe ser usado dentro de CartProvider");
  }
  return context;
};
