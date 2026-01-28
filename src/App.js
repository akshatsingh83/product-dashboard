import ProductList from "./components/ProductList";
import AddProductForm from "./components/AddProductForm";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Dashboard</h1>
      <AddProductForm />
      <ProductList />
    </div>
  );
}

export default App;

