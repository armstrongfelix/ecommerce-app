import { useParams } from "react-router";
import { useState, useEffect } from "react";

function ProductDetailsPage() {
  const [product, setProduct] = useState({});

  let { id } = useParams();

  useEffect(() => {
    async function getSingleProduct() {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await response.json();
      setProduct(data);
    }
    getSingleProduct();
  }, [id]);

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start gap-8 p-4 md:p-12">
      <h1 className="text-2xl md:text-4xl font-bold text-center mt-4 md:mt-12">
        {product.title}
      </h1>
      <div className="flex items-center justify-center mt-4 md:mt-12">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-auto object-contain rounded-md md:w-2/3 md:h-2/3"
        />
      </div>

      <div className="flex items-center justify-center mt-4 md:mt-8">
        <p className="text-xl md:text-2xl font-bold text-purple-500">
          <span className="text-black">Price</span> ${product.price}
        </p>
      </div>
      <div className="flex items-center justify-center w-full md:w-4/6 px-4">
        <p className="text-base md:text-lg font-bold text-gray-700">
          {product.description}
        </p>
      </div>
      <div>
        <p className="text-sm md:text-base font-bold text-gray-700">
          <span className="text-black">Category: </span>
          {product.category}
        </p>
      </div>
      <div>
        <p className="text-sm md:text-base font-bold text-gray-700">
          <span className="text-black">Rating: </span>
          {product.rating && product.rating.rate}
        </p>
      </div>
    </div>
  );
}

export default ProductDetailsPage;
