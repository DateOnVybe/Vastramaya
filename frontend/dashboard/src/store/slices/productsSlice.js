import { createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toggleCreateProductModal, toggleUpdateProductModal } from "./extraSlice";

const productSlice = createSlice({
  name: "product",
  initialState: {
    loading: false,
    products: [],
    totalProducts: 0,
  },
  reducers: {
    createProductRequest(state) {
      state.loading = true;
    },
    createProductSuccess(state, action) {
      state.loading = false;
      state.products = [action.payload, ...state.payload];
    },
    createProductFailed(state) {
      state.loading = true;
    },
    getAllProductsRequest(state) {
      state.loading = true;
    },
    getAllProductsSuccess(state, action) {
      state.loading = false;
      state.products = action.payload.products;
      state.totalProducts = action.payload.totalProducts;
    },
    getAllProductsFailed(state) {
      state.loading = true;
    },
    updateProductRequest(state) {
      state.loading = true;
    },
    updateProductSuccess(state, action) {
      state.loading = false;
      state.products = state.products.map((product) =>
        product.id === action.payload.id ? action.payload : product,
      );
      state.totalProducts = action.payload.totalProducts;
    },
    updateProductFailed(state) {
      state.loading = true;
    },
     deleteProductRequest(state) {
      state.loading = true;
    },
   deleteProductSuccess(state, action) {
      state.loading = false;
      state.products = state.products.filter(product=>product.id!==action.payload,
      );
      state.totalProducts = Math.max(0,state.totalProducts-1);
    },
    deleteProductFailed(state) {
      state.loading = true;
    },
  },
});

export const createNewProduct = (data)=>async(dispatch)=>{
  dispatch(productSlice.actions.createProductRequest)
  await axiosInstance.post("/product/admin/create" , data).then(res=>{
    dispatch(productSlice.actions.createProductSuccess(res.data.product));
    toast.success(res.data.message || "Product created successfully");
    dispatch(toggleCreateProductModal())
  }).catch(error=>{
    dispatch(productSlice.actions.createProductFailed());
    toast.error(error.response?.data?.message|| "Failed to create product")
  })
}

export const fetchAllProducts=(page)=>async(dispatch)=>{
  dispatch(productSlice.actions.getAllProductsRequest());
  await axiosInstance.get(`/product?page=${page ||1}`).then(res=>{
    dispatch(productSlice.actions.getAllProductsSuccess(res.data));
  }).catch(error=>{
    dispatch(productSlice.actions.getAllProductsFailed())
  })
}

export const updateProduct = (data , id)=>async(dispatch)=>{
  dispatch(productSlice.actions.createProductRequest)
  await axiosInstance.put(`/product/admin/update/${id}` , data).then(res=>{
    dispatch(productSlice.actions.updateProductSuccess(res.data.updatedProduct));
    toast.success(res.data.message || "Product created successfully");
    dispatch(toggleUpdateProductModal())
  }).catch(error=>{
    dispatch(productSlice.actions.updateProductFailed());
    toast.error(error.response?.data?.message|| "Failed to create product")
  })
}

export const deleteProduct=(id,page)=>{
    dispatch(productSlice.actions.deleteProductRequest());
    await axiosInstance.delete(`/product/admin/delete/${id}`).then(res=>{
      dispatch(productSlice.actions.deleteProductSuccess(id));
      toast.success(res.data.message || "product deleted successfully")
      const state = getState();
      const updatedTotal = state.product.totalProducts;
      const updatedMaxPage =Math.ceil(updatedTotal/10)||1;
      const validPage =Math.min(page ,updatedMaxPage);
      dispatch(fetchAllProducts(validPage))
    }).catch(error=>{
      dispatch(productSlice.actions.deleteProductFailed());
      toast.error(error.response?.data?.message || "failed to delete product")
    })


}

export default productSlice.reducer;
