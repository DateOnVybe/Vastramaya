import { createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";

export const adminSlice = createSlice({
  name: "admin",
  initialState: {
    loading: false,
    totalUsers: 0,
    users: [],
    totalRevenueAllTime: 0,
    todayRevenue: 0,
    yesterdayRevenue: 0,
    totalUsersCount: 0,
    monthlySales: [],
    orderStatusCounts: {},
    topSellingProducts: [],
    lowStockProducts: 0,
    revenueGrowth: "",
    newUsersThisMonth: 0,
    currentMonthSales: 0,
  },
  reducers: {
    getAllUsersRequest(state) {
      state.loading = true;
    },
    getAllUsersSuccess(state, action) {
      state.loading = false;
      state.users = action.payload.users;
      state.totalUsers = action.payload.totalUsers;
    },
    getAllUsersFailed(state) {
      state.loading = false;
    },

    deleteUserRequest(state) {
      state.loading = true;
    },
    deleteUserSuccess(state, action) {
      state.loading = false;
      state.users = state.users.filter((user) => user.id !== action.payload);
      state.totalUsers = Math.max(0, state.totalUsers - 1);
      state.totalUsersCount = Math.max(0, state.totalUsersCount - 1);
    },
    deleteUserFailed(state) {
      state.loading = false;
    },

    getStateRequest(state) {
      state.loading = true;
    },
    getStateSuccess(state, action) {
      state.loading = false;
      state.totalRevenueAllTime = action.payload.totalRevenueAllTime;
      state.todayRevenue = action.payload.todayRevenue;
      state.yesterdayRevenue = action.payload.yesterdayRevenue;
      state.totalUsersCount = action.payload.totalUsersCount;
      state.monthlySales = action.payload.monthlySales;
      state.orderStatusCounts = action.payload.orderStatusCounts;
      state.topSellingProducts = action.payload.topSellingProducts;
      state.lowStockProducts = action.payload.lowStockProducts?.length ?? 0;
      state.revenueGrowth = action.payload.revenueGrowth;
      state.newUsersThisMonth = action.payload.newUsersThisMonth;
      state.currentMonthSales = action.payload.currentMonthSales;
    },
    getStateFailed(state) {
      state.loading = false;
    },
  },
});

export const fetchAllUsers = (page = 1) => async (dispatch) => {
  dispatch(adminSlice.actions.getAllUsersRequest());
  try {
    const res = await axiosInstance.get(`/admin/getallusers?page=${page}`);
    dispatch(adminSlice.actions.getAllUsersSuccess(res.data));
  } catch (error) {
    dispatch(adminSlice.actions.getAllUsersFailed());
    toast.error(error.response?.data?.message || "Failed to load users");
  }
};

export const deleteUser = (id, page = 1) => async (dispatch, getState) => {
  dispatch(adminSlice.actions.deleteUserRequest());
  try {
    const res = await axiosInstance.delete(`/admin/delete/${id}`);
    dispatch(adminSlice.actions.deleteUserSuccess(id));
    toast.success(res.data.message || "User deleted successfully");

    const { totalUsers } = getState().admin;
    const updatedMaxPage = Math.max(1, Math.ceil(totalUsers / 10));
    const validPage = Math.min(page, updatedMaxPage);

    dispatch(fetchAllUsers(validPage));
  } catch (error) {
    dispatch(adminSlice.actions.deleteUserFailed());
    toast.error(error.response?.data?.message || "Failed to delete user");
  }
};

export const getDashboardStats = () => async (dispatch) => {
  dispatch(adminSlice.actions.getStateRequest());
  try {
    const res = await axiosInstance.get("/admin/fetch/dashboard-stats");
    dispatch(adminSlice.actions.getStateSuccess(res.data));
  } catch (error) {
    dispatch(adminSlice.actions.getStateFailed());
    toast.error(error.response?.data?.message || "Failed to load dashboard stats");
  }
};

export default adminSlice.reducer;