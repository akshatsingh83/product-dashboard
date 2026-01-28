const initialState = {
  byId: {},
  allIds: [],
  loading: false,
  error: null,
};

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case "FETCH_PRODUCTS_START":
      return { ...state, loading: true, error: null };

    case "FETCH_PRODUCTS_SUCCESS":
      const byId = {};
      const allIds = [];

      action.payload.forEach(product => {
        byId[product.id] = product;
        allIds.push(product.id);
      });

      return { ...state, loading: false, byId, allIds };

    case "FETCH_PRODUCTS_ERROR":
      return { ...state, loading: false, error: action.payload };

    case "ADD_PRODUCT":
      return {
        ...state,
        byId: {
          ...state.byId,
          [action.payload.id]: action.payload,
        },
        allIds: [...state.allIds, action.payload.id],
      };

    default:
      return state;
  }
}
