import { create } from "zustand";

interface CartItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  mrp?: number;
  image: string;
  selectedModel?: string;
  customDetails?: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  appliedCoupon: string;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "id" | "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  setAppliedCoupon: (code: string) => void;
  clearCoupon: () => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,
  appliedCoupon: "",
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  setAppliedCoupon: (code) => set({ appliedCoupon: code.trim().toUpperCase() }),
  clearCoupon: () => set({ appliedCoupon: "" }),
  addItem: (item) => {
    set((state) => {
      const existing = state.items.find(
        (i) => i.productId === item.productId && i.selectedModel === item.selectedModel
      );
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
          isOpen: true,
        };
      }
      return {
        items: [...state.items, { ...item, quantity: 1, id: `${item.productId}-${Date.now()}` }],
        isOpen: true,
      };
    });
  },
  removeItem: (id) => {
    set((state) => ({ items: state.items.filter((item) => item.id !== id) }));
  },
  clearCart: () => set({ items: [], appliedCoupon: "" }),
  updateQuantity: (id, delta) => {
    set((state) => ({
      items: state.items
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[],
    }));
  },
  totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
  totalPrice: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
}));
