import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { axiosInstance } from "../../lib/axios";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    user: null,
    isAuthenticated: false,
  },
  reducers: {
    LoginRequest: (state) => {
      state.loading = true;
    },
    LoginSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    LoginFailed: (state) => {
      state.loading = false;
    },
    GetUserRequest: (state) => {
      state.loading = true;
    },
    GetUserSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    GetUserFailed: (state) => {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    },
    LogoutRequest: (state) => {
      state.loading = true;
    },
    LogoutSuccess: (state, action) => {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    },
    LogoutFailed: (state) => {
      state.loading = false;
    },
    ForgotPasswordRequest: (state) => {
      state.loading = true;
    },
    ForgotPasswordSuccess: (state, action) => {
      state.loading = false;
    },
    ForgotPasswordFailed: (state) => {
      state.loading = false;
    },
    ResetPasswordRequest: (state) => {
      state.loading = true;
    },
    ResetPasswordSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    ResetPasswordFailed: (state) => {
      state.loading = false;
    },
    UpdateProfileRequest: (state) => {
      state.loading = true;
    },
    UpdateProfileSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
    },
    UpdateProfileFailed: (state) => {
      state.loading = false;
    },
    UpdatePasswordRequest: (state) => {
      state.loading = true;
    },
    UpdatePasswordSuccess: (state, action) => {
      state.loading = false;
    },
    UpdatePasswordFailed: (state) => {
      state.loading = false;
    },
    resetAuthSlice: (state) => {
      state.loading = false;
      state.user = state.user;
      state.isAuthenticated = state.isAuthenticated;
    },
  },
});
export const Login = (data) => async (dispatch) => {
  dispatch(authSlice.actions.LoginRequest());
  try {
    const res = await axiosInstance.post("/auth/login", data);
    if (res.data?.user?.role === "Admin") {
      dispatch(authSlice.actions.LoginSuccess(res.data?.user));
      toast.success(res.data?.message);
    } else {
      dispatch(authSlice.actions.LoginFailed());
      toast.error(res.data?.message || "Access denied! Admin only ");
    }
  } catch (error) {
    dispatch(authSlice.actions.LoginFailed());
    toast.error(error.response?.data?.message || "Login Failed");
  }
};
export const GetUser = () => async (dispatch) => {
  dispatch(authSlice.actions.GetUserRequest());
  try {
    const res = await axiosInstance.get("/auth/get-user");
    dispatch(authSlice.actions.GetUserSuccess(res.data.user));
  } catch (error) {
    dispatch(authSlice.actions.GetUserFailed());
  }
};
export const Logout = () => async (dispatch) => {
  dispatch(authSlice.actions.LogoutRequest());
  try {
    const res = await axiosInstance.get("/auth/logout");
    dispatch(authSlice.actions.LogoutSuccess());
    dispatch(authSlice.actions.resetAuthSlice());
    toast.success(res.data?.message);
  } catch (error) {
    dispatch(authSlice.actions.LogoutFailed());
    toast.error(error.response?.data?.message || "Logout Failed");
  }
};
export const ForgotPassword = (email) => async (dispatch) => {
  dispatch(authSlice.actions.ForgotPasswordRequest());
  try {
    // const frontendUrl = "http://localhost:5174";
    const res = await axiosInstance.post(`/auth/password/reset`, {
      email,
    });

    dispatch(authSlice.actions.ForgotPasswordSuccess());
    toast.success(res.data.message);
  } catch (error) {
    dispatch(authSlice.actions.ForgotPasswordFailed());
    toast.error(
      error.response?.data?.message || "Cannot Access For Reset Password",
    );
  }
};
export const ResetPassword = (newData, token) => async (dispatch) => {
  dispatch(authSlice.actions.ResetPasswordRequest());
  try {
    const res = await axiosInstance.put(
      `/auth/password/reset/${token}`,
      newData,
    );

    dispatch(authSlice.actions.ResetPasswordSuccess(res.data?.user));
    toast.success(res.data?.message);
    navigator("/dashboard");
  } catch (error) {
    dispatch(authSlice.actions.ResetPasswordFailed());
    toast.error(error.response?.data?.message || "Failed to Reset Password");
  }
};
export const UpdateAdminProfile = (data) => async (dispatch) => {
  dispatch(authSlice.actions.UpdateProfileRequest());
  try {
    const res = await axiosInstance.put("/auth/profile/update", data);

    dispatch(authSlice.actions.UpdateProfileSuccess(res.data?.user));
    toast.success(res.data?.message);
  } catch (error) {
    dispatch(authSlice.actions.UpdateProfileFailed());
    toast.error(error.response?.data?.message || "Failed to Update  Profile");
  }
};
export const UpdateAdminPassword = (data) => async (dispatch) => {
  dispatch(authSlice.actions.UpdatePasswordRequest());
  try {
    const res = await axiosInstance.put("/auth/password/update", data);
    dispatch(authSlice.actions.UpdatePasswordSuccess(res.data?.user));
    toast.success(res.data?.message);
  } catch (error) {
    dispatch(authSlice.actions.UpdatePasswordFailed());
    toast.error(error.response?.data?.message || "Failed to Update  Password");
  }
};
export const resetAuthSlice = (dispatch) => {
  dispatch(authSlice.actions.resetAuthSlice());
};

export default authSlice.reducer;
