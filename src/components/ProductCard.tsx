import type{ GroceryItem } from "../types/type";
interface Props {
  item: GroceryItem;
  addToCart: (item: GroceryItem) => void;
}

const ProductCard = ({ item, addToCart }: Props) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold">{item.name}</h2>

      <p className="text-gray-700 mt-2">
        Price: ₹{item.price}
      </p>

      <p className="text-sm text-gray-500">
        {item.category}
      </p>

      <button
        onClick={() => addToCart(item)}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg mt-4 w-full"
      >
        Add To Cart
      </button>
    </div>
  );
};

export default ProductCard;