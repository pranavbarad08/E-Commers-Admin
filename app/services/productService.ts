export const fetchProducts = async () => {
  return [
    { id: 1, name: "iPhone 15", price: 80000 },
    { id: 2, name: "MacBook Pro", price: 150000 },
  ];
};

export const deleteProduct = async (id: number) => {
  console.log("Deleting product:", id);
  return { success: true };
};