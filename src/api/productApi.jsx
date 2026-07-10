const BASE_URL = "https://fakestoreapi.com/products";

export const getProducts = async () => {
  const res = await fetch(BASE_URL);

  if (!res.ok)
    throw new Error("Failed");

  return res.json();
};

export const getProduct = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`);

  if (!res.ok)
    throw new Error("Failed");

  return res.json();
};