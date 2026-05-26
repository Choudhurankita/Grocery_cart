import  type{ GroceryItem} from "../types/type"
import PriceDetails from "./PriceDetails";

interface Props {
  cart: GroceryItem[];
  removeFromCart: (index: number) => void;
  coupon: string;
  setCoupon: React.Dispatch<React.SetStateAction<string>>;
  applyCoupon: () => void;
  totalPrice: number;
  thresholdDiscount: number;
  couponDiscount: number;
  finalPrice: number;
}

const Cart = ({
  cart,
  removeFromCart,
  coupon,
  setCoupon,
  applyCoupon,
  totalPrice,
  thresholdDiscount,
  couponDiscount,
  finalPrice,
}: Props) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">
        Cart Items
      </h2>

      {cart.length === 0 ? (
        <p>No items added.</p>
      ) : (
        cart.map((item, index) => (
          <div
            key={index}
            className="flex justify-between border-b py-3"
          >
            <div>
              <p>{item.name}</p>
              <p>₹{item.price}</p>
            </div>

            <button
              onClick={() => removeFromCart(index)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))
      )}

      
      <div className="flex gap-2 mt-5">
        <input
          type="text"
          placeholder="Enter coupon"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          className="border p-2 rounded-lg flex-1"
        />
        <button
          onClick={applyCoupon}
          className="bg-blue-500 text-white px-4 rounded-lg"
        >
          Apply
        </button>
      </div>

      <PriceDetails
        totalPrice={totalPrice}
        thresholdDiscount={thresholdDiscount}
        couponDiscount={couponDiscount}
        finalPrice={finalPrice}
      />
    </div>
  );
};

export default Cart;