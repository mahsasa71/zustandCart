import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./components/Cart";

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <div className="max-w-7xl mx-auto p-6">

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetail />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

        </Routes>

      </div>

    </BrowserRouter>

  );

}

export default App;