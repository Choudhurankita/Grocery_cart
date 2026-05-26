import type{ GroceryItem } from "../types/type"
import ProductCard from "./ProductCard";

interface Props {
  items: GroceryItem[];
  addToCart: (item: GroceryItem) => void;
}
const ProductList = ({ items, addToCart }: Props) => {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {items.map((item) => (
        <ProductCard
          key={item.id}
          item={item}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
};

export default ProductList;