import { useEffect, useState } from "react";
import API from "../services/api";

function Cart() {
  const [cart, setCart] = useState(null);

  const fetchCart = async () => {
    try {
      const { data } = await API.get("/cart");
      setCart(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemove = async (productId) => {
    await API.delete("/cart", {
      data: { productId },
    });
    fetchCart();
  };

  const handleCheckout = async () => {
    await API.post("/orders");
    alert("Order placed successfully!");
    fetchCart();
  };

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="h-[80vh] flex items-center justify-center text-2xl">
        Your cart is empty
      </div>
    );
  }

  const total = cart.items.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        {cart.items.map((item) => (
          <div
            key={item._id}
            className="flex justify-between items-center border-b py-4"
          >
            <div>
              <h3 className="font-semibold text-lg">
                {item.product.name}
              </h3>
              <p className="text-gray-500">
                ₹{item.product.price} × {item.quantity}
              </p>
            </div>

            <button
              onClick={() =>
                handleRemove(item.product._id)
              }
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}

        <div className="flex justify-between items-center mt-6">
          <h2 className="text-xl font-bold">
            Total: ₹{total}
          </h2>

          <button
            onClick={handleCheckout}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
