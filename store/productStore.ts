// src/store/productStore.ts
import { create } from "zustand"

interface Product {
  id: number
  name: string
  image: string
  sales: number
  revenue: number
}

interface ProductStore {
  products: Product[]
  selectedProduct: Product | null
  setSelectedProduct: (product: Product | null) => void
  deleteProduct: (id: number) => void
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [
    { id: 1, name: "Wireless Headphones", image: "/headphones-audio-listen.jpg", sales: 320, revenue: 12000 },
    { id: 2, name: "Smartwatch", image: "/modern-black-smartwatch-with-fabric-strap.jpg", sales: 210, revenue: 15000 },
    { id: 3, name: "Gaming Mouse", image: "/computer-mouse-yellow-background-isolated-flat-lay.jpg", sales: 150, revenue: 750 },
  ],
  selectedProduct: null,
  setSelectedProduct: (product: Product | null) => set({ selectedProduct: product }),
  deleteProduct: (id: number) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
      selectedProduct: null,
    })),
}))