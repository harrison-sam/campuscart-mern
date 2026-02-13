import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="h-[80vh] flex items-center justify-center text-xl">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="h-[80vh] flex items-center justify-center text-xl">
        Product not found
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 gap-12 bg-white p-8 rounded-2xl shadow-lg">
        <img
          src={`http://localhost:5000${product.image}`}
          alt={product.name}
          className="w-full h-96 object-cover rounded-xl"
        />

        <div>
          <h1 className="text-3xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-gray-600 mb-6">
            {product.description}
          </p>

          <div className="text-2xl font-bold text-blue-600 mb-4">
            ₹{product.price}
          </div>

          <div className="mb-4">
            ⭐ {product.rating} ({product.numReviews} reviews)
          </div>

          <div className="mb-6">
            {product.stock > 0 ? (
              <span className="text-green-600 font-semibold">
                In Stock ({product.stock})
              </span>
            ) : (
              <span className="text-red-600 font-semibold">
                Out of Stock
              </span>
            )}
          </div>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
