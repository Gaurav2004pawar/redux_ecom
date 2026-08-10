
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../Features/ShopCart/productSlice";
import { addToCart } from "../Features/ShopCart/cartSlice";

const ProductList = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const status = useSelector((state) => state.products.status);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Our Products</h1>

      {status === "loading" && (
        <div className="text-center text-lg text-gray-700">Loading products...</div>
      )}

      {status === "failed" && (
        <div className="text-center text-lg text-red-600">Failed to load products.</div>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition"
          >
            <div className="h-56 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-contain"
              />
            </div>

            <h2 className="font-semibold text-lg mt-4 line-clamp-2">
              {product.title}
            </h2>

            <p className="text-sm text-gray-500 mt-2">{product.category}</p>

            <p className="text-xl font-bold text-green-600 mt-3">₹{product.price}</p>

            <p className="text-yellow-500 mt-2">⭐ {product.rating?.rate}</p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => dispatch(addToCart(product))}
                className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;

