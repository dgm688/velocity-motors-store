import { useEffect, useState } from "react";

function useFetchProducts(url) {
  const [products, setProducts] = useState([]);

  // Fetch products from backend
  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, [url]);

  return [products, setProducts];
}

export default useFetchProducts;