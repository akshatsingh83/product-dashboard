import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../actions/productActions";
import "./AddProductForm.css";

function AddProductForm() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();

    if (!title || !price) {
      setError("All fields are required");
      return;
    }

    dispatch(
      addProduct({
        id: Date.now(),
        title,
        price,
        image: "https://via.placeholder.com/150"
      })
    );

    setTitle("");
    setPrice("");
    setError("");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>Add Product</h3>

      {error && <p className="error">{error}</p>}

      <input
        placeholder="Product Name"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      <button>Add Product</button>
    </form>
  );
}

export default AddProductForm;
