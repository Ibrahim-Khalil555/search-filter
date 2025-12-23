import { useState } from "react";
import ProductsList from "./components/ProductsList";
import Search from "./components/Search";

const App = () => {
  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile Phone" },
    { id: 3, name: "Headphone" },
    { id: 4, name: "Keyboard" },
    { id: 5, name: "Mouse" },
  ];

  const [searchText, setSearchText] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product List</h2>

      <Search
        searchText={searchText}
        setSearchText={(pera) => setSearchText(pera)}
      />

      <ProductsList products={filteredProducts} />
    </div>
  );
};

export default App;
