import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartStore, CartItem } from './types';

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,

      addItem: (product, quantity = 1) => {
        const { items } = get();
        const existingItem = items.find(item => item.product.id === product.id);

        let newItems: CartItem[];
        if (existingItem) {
          newItems = items.map(item =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          newItems = [...items, { product, quantity }];
        }

        const newTotal = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        const newItemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

        set({
          items: newItems,
          total: newTotal,
          itemCount: newItemCount,
        });
      },

      removeItem: (productId) => {
        const { items } = get();
        const newItems = items.filter(item => item.product.id !== productId);
        const newTotal = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        const newItemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

        set({
          items: newItems,
          total: newTotal,
          itemCount: newItemCount,
        });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        const { items } = get();
        const newItems = items.map(item =>
          item.product.id === productId
            ? { ...item, quantity }
            : item
        );

        const newTotal = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        const newItemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

        set({
          items: newItems,
          total: newTotal,
          itemCount: newItemCount,
        });
      },

      clearCart: () => {
        set({
          items: [],
          total: 0,
          itemCount: 0,
        });
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
