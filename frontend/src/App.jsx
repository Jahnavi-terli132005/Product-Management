import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch all products
  const fetchProducts = () => {
    axios
      .get("http://localhost:5000/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add Product
  const addProduct = () => {
    if (name.trim() === "") {
      alert("Product name cannot be empty");
      return;
    }

    if (price <= 0 || price === "") {
      alert("Price must be greater than 0");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: name,
      price: Number(price),
    };

    axios
      .post("http://localhost:5000/products", newProduct)
      .then(() => {
        fetchProducts();
        setName("");
        setPrice("");
      })
      .catch((error) => console.log(error));
  };

  // Delete Product
  const deleteProduct = (id) => {
    axios
      .delete(`http://localhost:5000/products/${id}`)
      .then(() => {
        fetchProducts();
      })
      .catch((error) => console.log(error));
  };

  // Edit Product
  const editProduct = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setPrice(product.price);
  };

  // Update Product
  const updateProduct = () => {
    if (name.trim() === "") {
      alert("Product name cannot be empty");
      return;
    }

    if (price <= 0 || price === "") {
      alert("Price must be greater than 0");
      return;
    }

    const updatedProduct = {
      id: editingId,
      name: name,
      price: Number(price),
    };

    axios
      .put(`http://localhost:5000/products/${editingId}`, updatedProduct)
      .then(() => {
        fetchProducts();
        setEditingId(null);
        setName("");
        setPrice("");
      })
      .catch((error) => console.log(error));
  };

  // Search
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Total Price
  const totalPrice = products.reduce(
    (sum, product) => sum + Number(product.price),
    0
  );

  // Average Price
  const averagePrice =
    products.length > 0 ? (totalPrice / products.length).toFixed(2) : 0;

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Product Manager</h1>

      <hr />

      <input
        type="text"
        placeholder="Search Product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Total Products : {products.length}</h3>

      <h3>Total Price : ₹{totalPrice}</h3>

      <h3>Average Price : ₹{averagePrice}</h3>

      <hr />

      {filteredProducts.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{product.name}</h3>

          <p>₹{product.price}</p>

          <button onClick={() => editProduct(product)}>Edit</button>

          <button
            onClick={() => deleteProduct(product.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        </div>
      ))}

      <hr />

      <h2>{editingId ? "Update Product" : "Add Product"}</h2>

      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <br />
      <br />

      {editingId ? (
        <button onClick={updateProduct}>Update Product</button>
      ) : (
        <button onClick={addProduct}>Add Product</button>
      )}
    </div>
  );
}

export default App;