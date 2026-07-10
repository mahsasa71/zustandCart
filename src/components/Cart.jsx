import useCartStore from "../store/cartStore";
import CartItem from "./CartItem";

function Cart() {

  const cart = useCartStore(
    (state) => state.cart
  );

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (

    <div className="bg-white rounded-xl shadow p-5">

      <h2 className="text-2xl font-bold mb-5">

        Shopping Cart

      </h2>

      {cart.length === 0 ? (

        <p>Cart Empty</p>

      ) : (

        <>

          <div className="space-y-5">

            {cart.map(item => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))}

          </div>

          <div className="mt-8 border-t pt-5">

            <h2 className="text-2xl font-bold">

              Total : ${total.toFixed(2)}

            </h2>

          </div>

        </>

      )}

    </div>

  );

}

export default Cart;