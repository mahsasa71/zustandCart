import { Link } from "react-router-dom";
import useCartStore from "../store/cartStore";

function Navbar() {
  const cart = useCartStore((state) => state.cart);

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="bg-blue-600 text-white p-5">

      <div className="max-w-7xl mx-auto flex justify-between">

        <Link
          to="/"
          className="text-3xl font-bold"
        >
          Zustand Shop
        </Link>

<Link
  to="/cart"
  className="text-xl font-bold"
>
  🛒 {count}
</Link>

      </div>

    </nav>
  );
}

export default Navbar;