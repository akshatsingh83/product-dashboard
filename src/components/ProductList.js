import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../actions/productActions";

function ProductList() {
  const dispatch = useDispatch();
  const { byId, allIds, loading, error } = useSelector(
    state => state.products
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {allIds.map(id => (
        <li key={id}>
          {byId[id].title} — ₹{byId[id].price}
        </li>
      ))}
    </ul>
  );
}

export default ProductList;
