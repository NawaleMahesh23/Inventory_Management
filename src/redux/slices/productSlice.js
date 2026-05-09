import { createSlice } from "@reduxjs/toolkit";

const savedProducts =
  JSON.parse(localStorage.getItem("products")) || [];

const productSlice = createSlice({
  name: "products",

  initialState: {
    items: savedProducts,
  },

  reducers: {
    addProduct: (state, action) => {
      state.items.push(action.payload);

      localStorage.setItem(
        "products",
        JSON.stringify(state.items)
      );
    },

    deleteProduct: (state, action) => {
      state.items = state.items.filter(
        (product) => product.id !== action.payload
      );

      localStorage.setItem(
        "products",
        JSON.stringify(state.items)
      );
    },

    updateProduct: (state, action) => {
      state.items = state.items.map((product) =>
        product.id === action.payload.id
          ? action.payload
          : product
      );

      localStorage.setItem(
        "products",
        JSON.stringify(state.items)
      );
    },
  },
});

export const {
  addProduct,
  deleteProduct,
  updateProduct,
} = productSlice.actions;

export default productSlice.reducer;