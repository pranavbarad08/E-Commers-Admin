import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Address = {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
};

type AddressStore = {
  addresses: Address[];
  addAddress: (address: Omit<Address, "id">) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  clearAddresses: () => void;
};

export const useAddressStore = create<AddressStore>()(
  persist(
    (set) => ({
      addresses: [],

      addAddress: (address) =>
        set((state) => {
          const newAddress: Address = {
            ...address,
            id: `ADDR-${Date.now()}`,
          };

          // If this is the first address or marked as default, set it as default
          if (state.addresses.length === 0 || address.isDefault) {
            return {
              addresses: [
                ...state.addresses.map((addr) => ({ ...addr, isDefault: false })),
                newAddress,
              ],
            };
          }

          return {
            addresses: [...state.addresses, newAddress],
          };
        }),

      updateAddress: (id, updatedFields) =>
        set((state) => ({
          addresses: state.addresses.map((addr) =>
            addr.id === id ? { ...addr, ...updatedFields } : addr
          ),
        })),

      deleteAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.filter((addr) => addr.id !== id),
        })),

      setDefaultAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.map((addr) => ({
            ...addr,
            isDefault: addr.id === id,
          })),
        })),

      clearAddresses: () => set({ addresses: [] }),
    }),
    {
      name: "address-storage",
    }
  )
);
