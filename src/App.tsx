import { useEffect, useMemo, useState } from "react";
import { groceryItems } from "./data/groceryData";
import type { CartItem, GroceryItem } from "./types/type"

function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [history, setHistory] = useState<CartItem[][]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("");
  const [coupon, setCoupon] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);


  const addToCart = (item: GroceryItem) => {
    setHistory((prev) => [...prev, [...cart]]);

    setCart((prev) => {
      const exists = prev.find((c) => c.item.id === item.id);

      if (exists) {
        return prev.map((c) =>
          c.item.id === item.id
            ? { ...c, quantity: c.quantity + 1 }
            : c
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const decreaseQty = (id: number) => {
    setHistory((prev) => [...prev, [...cart]]);

    setCart((prev) =>
      prev
        .map((c) =>
          c.item.id === id
            ? { ...c, quantity: c.quantity - 1 }
            : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const undo = () => {
    if (history.length === 0) return;

    const last = history[history.length - 1];

    setCart(last);
    setHistory((prev) => prev.slice(0, -1));
  };
  const applyCoupon = () => {
    if (coupon === "SAVE10") setCouponDiscount(10);
    else if (coupon === "SAVE20") setCouponDiscount(20);
    else {
      setCouponDiscount(0);
      alert("Invalid Coupon");
    }
  };

  const filteredItems = useMemo(() => {
    let items = [...groceryItems];

    if (search) {
      items = items.filter((i) =>
        i.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      items = items.filter((i) => i.category === category);
    }

    if (sortOrder === "low") {
      items.sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "high") {
      items.sort((a, b) => b.price - a.price);
    }

    return items;
  }, [search, category, sortOrder]);
  const totalPrice = cart.reduce(
    (acc, c) => acc + c.item.price * c.quantity,
    0
  );

  const thresholdDiscount =
    totalPrice >= 300 ? totalPrice * 0.1 : 0;

  const finalPrice =
    totalPrice -
    thresholdDiscount -
    (totalPrice * couponDiscount) / 100;

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="bg-gradient-to-r from-green-500 to-emerald-700 text-white p-4 shadow-md">
        <h1 className="text-2xl font-bold text-center">
          🛒 Grocery Store
        </h1>
      </div>

      <div className="max-w-7xl mx-auto p-5">

        <div className="flex flex-col md:flex-row gap-3 mb-6">

          <input
            className="border p-2 rounded w-full"
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border p-2 rounded"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All</option>
            <option>Fruits</option>
            <option>Dairy</option>
            <option>Bakery</option>
            <option>Grains</option>
            <option>Protein</option>
          </select>
          <select
            className="border p-2 rounded"
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="low">Low → High</option>
            <option value="high">High → Low</option>
          </select>

          <button
            onClick={undo}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Undo
          </button>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="grid md:grid-cols-2 gap-4">

            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
              >
                <h3 className="font-bold text-lg">
                  {item.name}
                </h3>

                <p className="text-gray-500 text-sm">
                  {item.category}
                </p>

                <p className="text-green-600 font-semibold">
                  ₹{item.price}
                </p>

                <button
                  onClick={() => addToCart(item)}
                  className="mt-3 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
                >
                  Add
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-xl">

            <h2 className="text-xl font-bold mb-4">
              🛒 Cart
            </h2>

            {cart.length === 0 ? (
              <p className="text-gray-500">
                Cart is empty
              </p>
            ) : (
              <div className="space-y-4">

                {cart.map((c) => (
                  <div
                    key={c.item.id}
                    className="flex items-center justify-between bg-gray-50 p-4 rounded-xl"
                  >
                    <div>
                      <h3 className="font-semibold">
                        {c.item.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        ₹{c.item.price}
                      </p>

                      <p className="text-green-600 font-medium">
                        Total: ₹
                        {c.item.price * c.quantity}
                      </p>
                    </div>


                    <div className="flex items-center gap-2">

                      <button
                        onClick={() =>
                          decreaseQty(c.item.id)
                        }
                        className="w-9 h-9 rounded-full bg-red-500 text-white hover:bg-red-600"
                      >
                        -
                      </button>

                      <span className="font-bold">
                        {c.quantity}
                      </span>

                      <button
                        onClick={() =>
                          addToCart(c.item)
                        }
                        className="w-9 h-9 rounded-full bg-green-500 text-white hover:bg-green-600"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-5 border-t pt-4 bg-gray-50 p-3 rounded-xl">

              <h3 className="font-bold mb-2">
                🎟 Coupon
              </h3>

              <div className="flex gap-2">

                <input
                  value={coupon}
                  onChange={(e) =>
                    setCoupon(e.target.value)
                  }
                  className="border p-2 rounded w-full"
                  placeholder="Enter code"
                />

                <button
                  onClick={applyCoupon}
                  className="bg-blue-500 text-white px-4 rounded"
                >
                  Apply
                </button>
              </div>

              {couponDiscount > 0 && (
                <p className="text-green-600 mt-2">
                  Coupon Applied: {couponDiscount}%
                </p>
              )}
            </div>

            <div className="mt-5 border-t pt-4 space-y-1">

              <p>Total: ₹{totalPrice}</p>

              <p>
                Discount: ₹
                {thresholdDiscount.toFixed(2)}
              </p>

              <p>Coupon: {couponDiscount}%</p>

              <h2 className="text-2xl font-bold text-green-600">
                Final: ₹{finalPrice.toFixed(2)}
              </h2>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;