export function fetchProducts() {
  return async function (dispatch) {
    dispatch({ type: "FETCH_PRODUCTS_START" });

    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();

      dispatch({
        type: "FETCH_PRODUCTS_SUCCESS",
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: "FETCH_PRODUCTS_ERROR",
        payload: error.message,
      });
    }
  };
}

export function addProduct(product) {
  return {
    type: "ADD_PRODUCT",
    payload: product,
  };
}
