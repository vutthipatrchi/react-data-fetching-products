import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios"

function App() {
  const [result, setResult] = useState([])

  const getData = async () => {
      const response = await axios.get("http://localhost:4001/products")
      setResult(response.data.data)
  }

  const onDelete = async (id) => {
    await axios.delete(`http://localhost:4001/products/${id}`)
    getData()
  }

  useEffect(() => {getData()},[])

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list" >
      {result.map((item) => 
          {return <div className="product" key = {item.id}>
          <div className="product-preview">
            <img
              src={item.image}
              alt={item.name}
              width="350"
              height="350"
            />
          </div>
           <div className="product-detail">
            <h1>{item.name}</h1>
            <h2>{item.price} Baht</h2>
            <p>{item.description}</p>
          </div> 
          <button className="delete-button" onClick={(() => {onDelete(item.id)})}>x</button>
        </div>
       })}
          

       </div>
    </div>
  );
}

export default App;
