import useCartStore from "../store/cartStore";

function CartItem({ item }) {

  const {
    increase,
    decrease,
    remove,
  } = useCartStore();

  return (

    <div className="flex gap-4 border-b pb-4">

      <img
        src={item.image}
        className="w-20 h-20 object-contain"
      />

      <div className="flex-1">

        <h3 className="font-bold">
          {item.title}
        </h3>

        <p className="text-blue-600">
          ${item.price}
        </p>

        <div className="flex gap-3 mt-3">

          <button
            onClick={() => decrease(item.id)}
            className="bg-gray-300 px-3 rounded"
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={() => increase(item.id)}
            className="bg-gray-300 px-3 rounded"
          >
            +
          </button>

        </div>

        <button
          onClick={() => remove(item.id)}
          className="text-red-500 mt-3"
        >
          Remove
        </button>

      </div>

    </div>

  );
}

export default CartItem;