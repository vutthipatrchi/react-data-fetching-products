import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");

  const getProducts = async () => {
    try{
      setStatus("loading")
    const response = await axios.get("http://localhost:4001/products");
    setProducts(response.data.data);
    setStatus("complete")
  } catch (error){
    console.error("Fetching Error...", error)
    setStatus("failed")
  }
}


  useEffect(() => {
    getProducts();
  }, []);

const handleDelete = async (productId) => {
  try {
    await axios.delete(`http://localhost:4001/products/${productId}`);

    setProducts(products.filter((product) => product.id !== productId));
  } catch (error) {
    console.error("Cannot delete product:", error);
  }
};
  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      {status === "loading"? (
        <div
          className="loading-container"
          style={{ textAlign: "center", padding: "40px", fontSize: "20px" }}
        >
          <h2>Loading...</h2>
        </div>
      ) : status === "failed" ? (
      <div className="error-container">
          <h2>Fetching Error...</h2>
        </div>):(
        <div className="product-list">
          {products.map((product) => {
            return (
              <div className="product" key={product.id}>
                <div className="product-preview">
                  <img
                    src={product.image}
                    alt={product.name}
                    width="350"
                    height="350"
                  />
                </div>
                <div className="product-detail">
                  <h1>Product name: {product.name}</h1>
                  <h2>Product price: {product.price}</h2>
                  <p>Product description: {product.description}</p>
                </div>

                <button
                  className="delete-button"
                  onClick={() => handleDelete(product.id)}
                >
                  x
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;
