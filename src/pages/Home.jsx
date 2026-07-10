import { useEffect, useState } from "react";

import { getProducts } from "../api/productApi";

import Loader from "../components/Loader";
import ProductGrid from "../components/ProductGrid";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";

function Home() {

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [selected, setSelected] = useState("all");

  useEffect(() => {

    async function fetchProducts() {

      try {

        const data = await getProducts();

        setProducts(data);

      } finally {

        setLoading(false);

      }

    }

    fetchProducts();

  }, []);

  if (loading) return <Loader />;

  const categories = [
    ...new Set(products.map((p) => p.category)),
  ];

  const filtered = products.filter((product) => {

    const searchMatch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      selected === "all" ||
      product.category === selected;

    return searchMatch && categoryMatch;
  });

  return (

    <div>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <CategoryFilter
        categories={categories}
        selected={selected}
        setSelected={setSelected}
      />

      <ProductGrid products={filtered} />

    </div>

  );
}

export default Home;