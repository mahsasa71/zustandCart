import { Link } from "react-router-dom";
import useCartStore from "../store/cartStore";

function ProductCard({ product }) {

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-xl transition p-4 flex flex-col">

      <img
        src={product.image}
        className="w-40 h-40 object-contain mx-auto"
      />

      <h2 className="font-bold mt-4 line-clamp-2">
        {product.title}
      </h2>

      <p className="text-gray-500 text-sm mt-2">
        {product.category}
      </p>

      <p className="text-blue-600 text-xl font-bold mt-3">
        ${product.price}
      </p>

      <div className="flex gap-2 mt-auto pt-5">

        <Link
          to={`/product/${product.id}`}
          className="flex-1 bg-gray-700 text-white py-2 rounded text-center"
        >
          Details
        </Link>

        <button
          onClick={() => addToCart(product)}
          className="flex-1 bg-blue-600 text-white rounded"
        >
          Add
        </button>

      </div>

    </div>
  );
}

export default ProductCard;