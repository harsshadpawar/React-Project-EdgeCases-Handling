import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [Search, setSearch] = useState("Dining");

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        setLoading(true);
        setError(false);
        const response = await axios.get("/api/products?search=" + Search, {
          signal: controller.signal,
        });
        console.log(response.data);
        setProducts(response.data);
        setLoading(false);
      } catch (error) {
        if (axios.isCancel(error)) {
          console.log("request canceled", error.message);
          return;
        }
        setError(true);
        setLoading(false);
      }
    })();
    //cleanup
    return () => {
      controller.abort();
    };
  }, [Search]);

  return (
    <>
      <h1>Chai Code in React</h1>
      <input
        type="text"
        placeholder="Search"
        value={Search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading && <h2>Loading...</h2>}
      {error && <h2>Something went wrong</h2>}
      <h2>Number of products are : {products.length}</h2>
    </>
  );
}

export default App;
