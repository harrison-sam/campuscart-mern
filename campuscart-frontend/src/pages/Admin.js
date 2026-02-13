import { useEffect, useState } from "react";
import API from "../services/api";

function Admin() {
  const [products, setProducts] = useState([]);
  const [revenue, setRevenue] = useState(null);
  const [loading, setLoading] = useState(true);

  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });

  const fetchProducts = async () => {
    const { data } = await API.get("/products");
    setProducts(data);
  };

  const fetchRevenue = async () => {
    const { data } = await API.get("/orders/analytics/revenue");
    setRevenue(data);
  };

  useEffect(() => {
    const init = async () => {
      try {
        await fetchProducts();
        await fetchRevenue();
      } catch (error) {
        alert("Admin access required");
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      await API.post("/products", newProduct);
      alert("Product created");
      setNewProduct({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
      });
      fetchProducts();
    } catch (error) {
      alert("Failed to create product");
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (error) {
      alert("Delete failed");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <p>Loading admin panel...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      {revenue && (
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-xl font-bold mb-2">
            Revenue Analytics
          </h2>
          <p>Total Orders: {revenue.totalOrders}</p>
          <p>Total Revenue: ₹{revenue.totalRevenue}</p>
        </div>
      )}

      <div className="bg-white p-6 rounded-xl shadow-md mb-6">
        <h2 className="text-xl font-bold mb-4">
          Create Product
        </h2>

        <form onSubmit={handleCreate} className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Category"
            value={newProduct.category}
            onChange={(e) =>
              setNewProduct({ ...newProduct, category: e.target.value })
            }
            className="border p-2 rounded"
          />

          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
            className="border p-2 rounded"
          />

          <input
            type="number"
            placeholder="Stock"
            value={newProduct.stock}
            onChange={(e) =>
              setNewProduct({ ...newProduct, stock: e.target.value })
            }
            className="border p-2 rounded"
          />

          <textarea
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                description: e.target.value,
              })
            }
            className="border p-2 rounded col-span-2"
          />

          <button className="bg-blue-600 text-white py-2 rounded col-span-2">
            Create Product
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold mb-4">
          Manage Products
        </h2>

        {products.map((product) => (
          <div
            key={product._id}
            className="flex justify-between items-center border-b py-2"
          >
            <span>
              {product.name} — ₹{product.price}
            </span>

            <button
              onClick={() => handleDelete(product._id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
