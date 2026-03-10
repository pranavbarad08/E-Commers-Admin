import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Product = {
  id: number;
  name: string;
  price: string;
  image: string;
  quantity?: number;
};

export type Order = {
  id: string;
  product: Product;
  date: string;
  status: string;
};

type CartStore = {
  cart: Product[];
  wishlist: Product[];
  orders: Order[];
  checkoutItems: Product[]; // Items selected for checkout via Buy Now

  addToCart: (product: Product) => void;
  addToWishlist: (product: Product) => void;

  removeFromCart: (id: number) => void;
  removeFromWishlist: (id: number) => void;

  moveToCart: (product: Product) => void;

  clearCart: () => void;
  
  placeOrder: (product: Product) => void;
  
  updateQuantity: (id: number, quantity: number) => void;
  
  setCheckoutItems: (products: Product[]) => void; // Set items for checkout
  clearCheckoutItems: () => void; // Clear checkout items after purchase
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      orders: [],
      checkoutItems: [],

      // Add to Cart
      addToCart: (product) =>
        set((state) => {
          const exists = state.cart.find((item) => item.id === product.id);
          if (exists) return state;

          return {
            cart: [...state.cart, { ...product, quantity: 1 }],
          };
        }),

      // Add to Wishlist
      addToWishlist: (product) =>
        set((state) => {
          const exists = state.wishlist.find((item) => item.id === product.id);
          if (exists) return state;

          return {
            wishlist: [...state.wishlist, product],
          };
        }),

      // Remove from Cart
      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        })),

      // Remove from Wishlist
      removeFromWishlist: (id) =>
        set((state) => ({
          wishlist: state.wishlist.filter((item) => item.id !== id),
        })),

      // Move wishlist product to cart
      moveToCart: (product) =>
        set((state) => ({
          wishlist: state.wishlist.filter((item) => item.id !== product.id),
          cart: [...state.cart, { ...product, quantity: 1 }],
        })),

      // Clear Cart (clears everything on logout)
      clearCart: () => set({ cart: [], wishlist: [], orders: [] }),
      
      // Place Order
      placeOrder: (product) =>
        set((state) => {
          const newOrder: Order = {
            id: `ORD-${Date.now()}-${product.id}`,
            product,
            date: new Date().toISOString(),
            status: "Confirmed",
          };
          
          return {
            orders: [...state.orders, newOrder],
            // Remove from cart after order
            cart: state.cart.filter((item) => item.id !== product.id),
          };
        }),
      
      // Update Quantity
      updateQuantity: (id, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
          ),
        })),
      
      // Set Checkout Items (for Buy Now flow)
      setCheckoutItems: (products) =>
        set({ checkoutItems: products }),
      
      // Clear Checkout Items
      clearCheckoutItems: () =>
        set({ checkoutItems: [] }),
    }),
    {
      name: "cart-storage", // localStorage key
    }
  )
);