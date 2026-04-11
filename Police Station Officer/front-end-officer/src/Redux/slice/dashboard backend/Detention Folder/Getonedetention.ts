import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "@/interface"

interface Getonedetention {
  id: number;
  detention_number: string;
  full_name: string;
  mothers_name: string;
  age: number;
  gender: string;
  address: string;
  arrested_day: string;
  release_day: string;
  detention_reason: string;
  detention_location: string;
  cell_number: string;
  description: string;
  medical_condition: string;
  lawyer_name: string;
  lawyer_contact: string;
  case_id: number;
}

const initialState = {
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: "",
  data: null as Getonedetention | null,
};

export const getonedetentionfn = createAsyncThunk(
  'detention/getone',
  async (id: any, { rejectWithValue }) => {
    try {
      console.log( `${Url}/detention/one/${id}`);
      const res = await axios.get(`${Url}/detention/one/${id}`);
      console.log("API Response:", res.data);
      
      // Check if response has message but no data (like your case)
      if (res.data.message && !res.data.data && !res.data.result && !res.data.id) {
        return rejectWithValue(res.data.message || "Detention record not found");
      }
      
      // Handle different response structures
      if (res.data.data) {
        return res.data.data;  // If response is { data: detention }
      } else if (res.data.result) {
        return res.data.result; // If response is { result: detention }
      } else if (res.data.id) {
        return res.data; // If response is direct detention object
      } else {
        return rejectWithValue("Detention record not found or invalid response format");
      }
    } catch (error) {
      console.error("API Error:", error);
      if (error instanceof axios.AxiosError) {
        return rejectWithValue(error.response?.data?.message || Errormesg);
      }
      return rejectWithValue(Errormesg);
    }
  }
);

export const getonedetentionSlice = createSlice({
  name: "getonedetention",
  initialState,
  reducers: {
    resetgetonedetention: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getonedetentionfn.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
        state.message = "";
      })
      .addCase(getonedetentionfn.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.data = action.payload;
        state.message = "";
        console.log("Data saved to state:", action.payload);
      })
      .addCase(getonedetentionfn.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
        state.message = String(action.payload);
        state.data = null;
      });
  },
});

export const { resetgetonedetention } = getonedetentionSlice.actions;
export default getonedetentionSlice.reducer;