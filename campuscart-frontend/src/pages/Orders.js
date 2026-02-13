import { useEffect, useState } from "react";
import API from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data } = await API.get("/orders");
      setOrders(data);
    };

    fetchOrders();
  }, []);

  if (!orders || orders.length === 0) {
    return (
      <div className="h-[80vh] flex items-center justify-center text-2xl">
        No orders found
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">
        Your Orders
      </h1>

      {orders.map((order) => (
        <div
          key={order._id}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <div className="flex justify-between mb-4">
            <span className="font-semibold">
              Order ID: {order._id}
            </span>
            <span className="text-blue-600 font-bold">
              {order.status}
            </span>
          </div>

          {order.items.map((item) => (
            <div
              key={item._id}
              className="flex justify-between py-2 border-b"
            >
              <span>{item.product.name}</span>
              <span>
                ₹{item.price} × {item.quantity}
              </span>
            </div>
          ))}

          <div className="text-right mt-4 font-bold text-lg">
            Total: ₹{order.totalAmount}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Orders;
