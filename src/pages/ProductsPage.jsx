import { useState, useEffect } from "react";
import { MdStar } from "react-icons/md";
import { Link } from "react-router";

function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      setProducts(data);
    };
    fetchProducts();
  }, []);

  return (
    <>
      <div
        className="
        p-4 sm:p-8 lg:p-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xxl:grid-cols-4   gap-4 sm:gap-8 lg:gap-16 items-center justify-center"
      >
        {products.map((product) => (
          <Link to={`/products/${product.id}`} key={product.id}>
            <div className="flex flex-col items-center justify-between shadow-md w-full h-auto min-h-[60vh] sm:min-h-[70vh] lg:min-h-[75vh] rounded-lg px-4 py-2 sm:px-8 sm:py-4">
              <h2 className="font-bold text-lg sm:text-xl text-black flex justify-start">
                {product.title}
              </h2>

              <img
                src={product.image}
                alt={product.title}
                className=" w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 object-contain 
               rounded-md"
              />
              <p className="flex items-center justify-start w-full text-sm sm:text-base">
                <span className="font-bold">Category: </span>
                <span>{product.category}</span>
              </p>

              <div className="flex items-center justify-start w-full">
                <p className="font-bold text-sm sm:text-lg flex justify-start items-center gap-1">
                  <p>Rating</p> <MdStar className="text-amber-500" /> :{" "}
                  <span className="px-2 sm:px-4">{product.rating.rate}</span>
                </p>
              </div>

              <div className="flex items-center justify-start w-full">
                <p className="font-bold text-sm sm:text-lg text-purple-500">
                  <span className=" text-black ">Price</span> ${product.price}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export default ProductsPage;
