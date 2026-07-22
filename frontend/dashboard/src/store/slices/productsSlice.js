import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { axiosInstance } from "../../lib/axios";
import { toggleCreateProductModal, toggleUpdateProductModal } from "./extraSlice";

const productSlice = createSlice({
  name: "product",
  initialState: {
    loading: false,
    fetchingProducts: false,
    products: [],
    totalProducts: 0,
    newProducts: [],
    topRatedProducts: [],
  },
  reducers: {
    createProductRequest(state) {
      state.loading = true;
    },
    createProductSuccess(state, action) {
      state.loading = false;
      state.products = [action.payload, ...state.products];
      state.totalProducts += 1;
    },
    createProductFailed(state) {
      state.loading = false;
    },

    getAllProductsRequest(state) {
      state.fetchingProducts = true;
    },
    getAllProductsSuccess(state, action) {
      state.fetchingProducts = false;
      state.products = action.payload.products;
      state.totalProducts = action.payload.totalProducts;
      state.newProducts = action.payload.newProducts;
      state.topRatedProducts = action.payload.topRatedProducts;
    },
    getAllProductsFailed(state) {
      state.fetchingProducts = false;
    },

    updateProductRequest(state) {
      state.loading = true;
    },
    updateProductSuccess(state, action) {
      state.loading = false;
      state.products = state.products.map((product) =>
        product.id === action.payload.id ? action.payload : product
      );
    },
    updateProductFailed(state) {
      state.loading = false;
    },

    deleteProductRequest(state) {
      state.loading = true;
    },
    deleteProductSuccess(state, action) {
      state.loading = false;
      state.products = state.products.filter((product) => product.id !== action.payload);
      state.totalProducts = Math.max(0, state.totalProducts - 1);
    },
    deleteProductFailed(state) {
      state.loading = false;
    },
  },
});

export const createNewProduct = (data) => async (dispatch) => {
  dispatch(productSlice.actions.createProductRequest());
  try {
    const res = await axiosInstance.post("/product/admin/create", data);
    dispatch(productSlice.actions.createProductSuccess(res.data.product));
    toast.success(res.data.message || "Product created successfully");
    dispatch(toggleCreateProductModal());
  } catch (error) {
    dispatch(productSlice.actions.createProductFailed());
    toast.error(error.response?.data?.message || "Failed to create product");
  }
};

export const fetchAllProducts = (page = 1) => async (dispatch) => {
  dispatch(productSlice.actions.getAllProductsRequest());
  try {
    const res = await axiosInstance.get(`/product?page=${page}`);
    dispatch(
      productSlice.actions.getAllProductsSuccess({
        products: res.data.products,
        totalProducts: res.data.totalProducts,
        newProducts: res.data.newProducts,
        topRatedProducts: res.data.topRatedProducts,
      })
    );
  } catch (error) {
    dispatch(productSlice.actions.getAllProductsFailed());
    toast.error(error.response?.data?.message || "Failed to load products");
  }
};

export const updateProduct = (data, id) => async (dispatch) => {
  dispatch(productSlice.actions.updateProductRequest());
  try {
    const res = await axiosInstance.put(`/product/admin/update/${id}`, data);
    dispatch(productSlice.actions.updateProductSuccess(res.data.updatedProduct));
    toast.success(res.data.message || "Product updated successfully");
    dispatch(toggleUpdateProductModal());
  } catch (error) {
    dispatch(productSlice.actions.updateProductFailed());
    toast.error(error.response?.data?.message || "Failed to update product");
  }
};

export const deleteProduct = (id, page = 1) => async (dispatch, getState) => {
  dispatch(productSlice.actions.deleteProductRequest());
  try {
    const res = await axiosInstance.delete(`/product/admin/delete/${id}`);
    dispatch(productSlice.actions.deleteProductSuccess(id));
    toast.success(res.data.message || "Product deleted successfully");

    const { totalProducts } = getState().product;
    const updatedMaxPage = Math.max(1, Math.ceil(totalProducts / 10));
    const validPage = Math.min(page, updatedMaxPage);

    dispatch(fetchAllProducts(validPage));
  } catch (error) {
    dispatch(productSlice.actions.deleteProductFailed());
    toast.error(error.response?.data?.message || "Failed to delete product");
  }
};

export default productSlice.reducer;