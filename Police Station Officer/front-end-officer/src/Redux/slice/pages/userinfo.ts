import { createSlice } from "@reduxjs/toolkit";

const initialState = localStorage.getItem("userCredentails")
  ? JSON.parse(localStorage.getItem("userCredentails")!)
  : {
      token: "",
    };

const userDetailSlice = createSlice({
  name: "userCredentails",
  reducers: {
    setUser: (state, action) => {
      state.token = action.payload.token;

      localStorage.setItem("userCredentails", JSON.stringify(state));
    },

    logout: (state) => {
      localStorage.removeItem("userCredentails");
      localStorage.removeItem("user");
      state.token = "";
    },
  },
  initialState,
});

export default userDetailSlice;
export const { setUser, logout } = userDetailSlice.actions;