import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../actions/productActions";
import "./ProductList.css";

function ProductList() {
  const dispatch = useDispatch();
  const { byId, allIds, loading, error } = useSelector(
    state => state.products
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p className="status">Loading products...</p>;
  if (error) return <p className="status error">Error: {error}</p>;

  return (
    <div className="product-grid">
      {allIds.map(id => {
        const product = byId[id];
        return (
          <div className="product-card" key={id}>
            <img
              src={product.image || "https://via.placeholder.com/150"}
              alt={product.title}
            />
            <h4>{product.title}</h4>
            <p className="price">₹{product.price}</p>
          </div>
        );
      })}
    </div>
  );
}

export default ProductList;
