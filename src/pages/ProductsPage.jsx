// src/pages/ProductsPage.jsx
import { useState, useEffect } from "react";
import { MdStar } from "react-icons/md";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";
import { api } from "../utils/api";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await api.getAllProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (e, product) => {
    e.preventDefault(); // Prevent navigation when clicking the button
    addToCart(product);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-lg mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-400"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className="
        p-4 sm:p-8 lg:p-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xxl:grid-cols-4 gap-4 sm:gap-8 lg:gap-16 items-center justify-center"
      >
        {products.map((product) => (
          <div key={product.id} className="relative">
            <Link to={`/products/${product.id}`}>
              <div className="flex flex-col items-center justify-between shadow-md w-full h-auto min-h-[60vh] sm:min-h-[70vh] lg:min-h-[75vh] rounded-lg px-4 py-2 sm:px-8 sm:py-4 hover:shadow-lg transition-shadow">
                <h2 className="font-bold text-lg sm:text-xl text-black flex justify-start line-clamp-2">
                  {product.title}
                </h2>

                <img
                  src={product.image}
                  alt={product.title}
                  className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 object-contain rounded-md"
                />
                <p className="flex items-center justify-start w-full text-sm sm:text-base">
                  <span className="font-bold">Category: </span>
                  <span>{product.category}</span>
                </p>

                <div className="flex items-center justify-start w-full">
                  <p className="font-bold text-sm sm:text-lg flex justify-start items-center gap-1">
                    <span>Rating</span> <MdStar className="text-amber-500" /> :{" "}
                    <span className="px-2 sm:px-4">
                      {product.rating?.rate || "N/A"}
                    </span>
                  </p>
                </div>

                <div className="flex items-center justify-start w-full">
                  <p className="font-bold text-sm sm:text-lg text-purple-500">
                    <span className="text-black">Price</span> ${product.price}
                  </p>
                </div>
              </div>
            </Link>
            <button
              onClick={(e) => handleAddToCart(e, product)}
              className="absolute bottom-4 right-4 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition shadow-md"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductsPage;
