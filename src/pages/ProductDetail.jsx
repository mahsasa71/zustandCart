import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../api/productApi";
import Loader from "../components/Loader";
import useCartStore from "../store/cartStore";

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  useEffect(() => {
    async function fetchProduct() {
      const data = await getProduct(id);
      setProduct(data);
    }

    fetchProduct();
  }, [id]);

  if (!product) return <Loader />;

  return (
    <div className="grid md:grid-cols-2 gap-10">

      <img
        src={product.image}
        className="w-full h-96 object-contain bg-white rounded-xl p-5 shadow"
      />

      <div>

        <h1 className="text-3xl font-bold">
          {product.title}
        </h1>

        <p className="text-gray-500 mt-3">
          {product.category}
        </p>

        <p className="text-4xl font-bold text-blue-600 mt-5">
          ${product.price}
        </p>

        <p className="mt-6 leading-8">
          {product.description}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg"
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
}

export default ProductDetail;