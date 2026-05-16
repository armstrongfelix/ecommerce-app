// src/pages/ProductDetailsPage.jsx
import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { MdShoppingCart, MdStar, MdStarOutline } from "react-icons/md";

function ProductDetailsPage() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { addToCart } = useCart();
  let { id } = useParams();

  useEffect(() => {
    async function getSingleProduct() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Product details:", data);
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
        setError(
          error.message ||
            "Failed to load product details. Please try again later.",
        );
      } finally {
        setLoading(false);
      }
    }
    getSingleProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mb-4"></div>
          <p className="text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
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

  if (!product) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Product not found</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start gap-8 p-4 md:p-12">
      <h1 className="text-2xl md:text-4xl font-bold text-center mt-4 md:mt-12">
        {product.title}
      </h1>

      <div className="flex items-center justify-center mt-4 md:mt-12 w-full max-w-2xl">
        <div className="bg-gray-100 rounded-lg p-8 w-full flex items-center justify-center min-h-[400px]">
          {!imageError ? (
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-auto max-h-[400px] object-contain rounded-md"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="text-center">
              <div className="text-8xl mb-4">
                {product.category === "electronics" && "📱"}
                {product.category === "jewelery" && "💍"}
                {product.category === "men's clothing" && "👕"}
                {product.category === "women's clothing" && "👗"}
              </div>
              <p className="text-gray-400">Product image not available</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-center mt-4 md:mt-8">
        <p className="text-xl md:text-2xl font-bold text-purple-500">
          <span className="text-black">Price</span> ${product.price}
        </p>
      </div>

      <div className="flex items-center justify-center w-full md:w-4/6 px-4">
        <p className="text-base md:text-lg text-gray-700 leading-relaxed">
          {product.description}
        </p>
      </div>

      <div>
        <p className="text-sm md:text-base font-semibold text-gray-700">
          <span className="text-black font-bold">Category: </span>
          <span className="capitalize">{product.category}</span>
        </p>
      </div>

      <div className="flex items-center gap-2">
        <p className="text-sm md:text-base font-semibold text-gray-700">
          <span className="text-black font-bold">Rating: </span>
          {product.rating && (
            <>
              <span className="flex items-center gap-1">
                {[...Array(5)].map((_, i) =>
                  i < Math.floor(product.rating.rate) ? (
                    <MdStar key={i} className="text-amber-500" />
                  ) : (
                    <MdStarOutline key={i} className="text-gray-300" />
                  ),
                )}
                <span className="text-gray-500 ml-1">
                  ({product.rating.rate} / 5 from {product.rating.count}{" "}
                  reviews)
                </span>
              </span>
            </>
          )}
        </p>
      </div>

      <button
        onClick={handleAddToCart}
        className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition shadow-md mt-4"
      >
        <MdShoppingCart className="text-2xl" />
        {addedToCart ? "Added to Cart! ✓" : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductDetailsPage;
