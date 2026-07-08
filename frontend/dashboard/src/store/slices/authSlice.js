import { createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios.js";
import { toast } from "react-toastify";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    user: null,
    isAuthenticated: false,
  },
  reducers: {
    loginRequest(state) {
      state.loading = true;
    },
    loginSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    loginFailed(state) {
      state.loading = false;
    },

    getUserRequest(state) {
      state.loading = true;
    },
    getUserSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    getUserFailed(state) {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    },

    logoutRequest(state) {
      state.loading = true;
    },
    logoutSuccess(state) {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    },
    logoutFailed(state) {
      state.loading = false;
    },

    forgotPasswordRequest(state) {
      state.loading = true;
    },
    forgotPasswordSuccess(state) {
      state.loading = false;
    },
    forgotPasswordFailed(state) {
      state.loading = false;
    },

    resetPasswordRequest(state) {
      state.loading = true;
    },
    // BUG FIX: this reducer used `action.payload` but never received `action` as a param.
    resetPasswordSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    resetPasswordFailed(state) {
      state.loading = false;
    },

    updateProfileRequest(state) {
      state.loading = true;
    },
    // BUG FIX: same issue — `action` param was missing here too.
    updateProfileSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
    },
    updateProfileFailed(state) {
      state.loading = false;
    },

    updatePasswordRequest(state) {
      state.loading = true;
    },
    updatePasswordSuccess(state) {
      state.loading = false;
    },
    updatePasswordFailed(state) {
      state.loading = false;
    },

    resetAuthSlice(state) {
      state.loading = false;
      state.user = state.user;
      state.isAuthenticated = state.isAuthenticated;
    },
  },
});

// Small helper so a network error (no `error.response`, e.g. server down /
// CORS / no internet) doesn't crash with "Cannot read properties of undefined".
const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message || error?.message || fallback;

export const login = (data) => async (dispatch) => {
  dispatch(authSlice.actions.loginRequest());
  try {
    const res = await axiosInstance.post("/auth/login", data);
    if (res.data.user.role === "Admin") {
      dispatch(authSlice.actions.loginSuccess(res.data.user));
      toast.success(res.data.message);
    } else {
      dispatch(authSlice.actions.loginFailed());
      toast.error("You are not authorized to access this page");
    }
  } catch (error) {
    dispatch(authSlice.actions.loginFailed());
    toast.error(getErrorMessage(error, "Login failed"));
  }
};

export const getUser = () => async (dispatch) => {
  dispatch(authSlice.actions.getUserRequest());
  try {
    const res = await axiosInstance.get("/auth/me");
    dispatch(authSlice.actions.getUserSuccess(res.data.user));
  } catch (error) {
    dispatch(authSlice.actions.getUserFailed());
    toast.error(getErrorMessage(error, "Failed to fetch user"));
  }
};

export const logout = () => async (dispatch) => {
  dispatch(authSlice.actions.logoutRequest());
  try {
    const res = await axiosInstance.get("/auth/logout");
    dispatch(authSlice.actions.logoutSuccess());
    toast.success(res.data.message);
    dispatch(authSlice.actions.resetAuthSlice());
  } catch (error) {
    dispatch(authSlice.actions.logoutFailed());
    toast.error(getErrorMessage(error, "Logout failed"));
    dispatch(authSlice.actions.resetAuthSlice());
  }
};

export const forgotPassword = (email) => async (dispatch) => {
  dispatch(authSlice.actions.forgotPasswordRequest());
  try {
    const res = await axiosInstance.post(
      "/auth/password/forgot?frontendUrl=http://localhost:5174",
      email
    );
    dispatch(authSlice.actions.forgotPasswordSuccess());
    toast.success(res.data.message);
  } catch (error) {
    dispatch(authSlice.actions.forgotPasswordFailed());
    toast.error(getErrorMessage(error, "Forgot password request failed"));
  }
};

export const resetPassword = (newData, token) => async (dispatch) => {
  dispatch(authSlice.actions.resetPasswordRequest());
  try {
    const res = await axiosInstance.put(`/auth/password/reset/${token}`, newData);
    dispatch(authSlice.actions.resetPasswordSuccess(res.data.user));
    toast.success(res.data.message);
  } catch (error) {
    dispatch(authSlice.actions.resetPasswordFailed());
    toast.error(getErrorMessage(error, "Reset password failed"));
  }
};

export const updateAdminProfile = (data) => async (dispatch) => {
  dispatch(authSlice.actions.updateProfileRequest());
  try {
    const res = await axiosInstance.put("/auth/profile/update", data);
    dispatch(authSlice.actions.updateProfileSuccess(res.data.user));
    toast.success(res.data.message);
  } catch (error) {
    dispatch(authSlice.actions.updateProfileFailed());
    toast.error(getErrorMessage(error, "Update profile failed"));
  }
};

export const updateAdminPassword = (data) => async (dispatch) => {
  dispatch(authSlice.actions.updatePasswordRequest());
  try {
    const res = await axiosInstance.put("/auth/password/update", data);
    dispatch(authSlice.actions.updatePasswordSuccess());
    toast.success(res.data.message);
  } catch (error) {
    dispatch(authSlice.actions.updatePasswordFailed());
    toast.error(getErrorMessage(error, "Update password failed"));
  }
};

export const resetAuthSlice = () => async (dispatch) => {
  dispatch(authSlice.actions.resetAuthSlice());
};

export default authSlice.reducer;