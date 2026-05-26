export type GroceryItem = {
  id: number;
  name: string;
  price: number;
  category: string;
};
export type CartItem = {
  item: GroceryItem;
  quantity: number;
};