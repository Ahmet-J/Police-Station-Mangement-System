import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "../../../../interface"

interface trashResponse {
    success : boolean,
    result : officer[]
}

const initialState = {
  isLoading: false,
  IsSUccess: false,
  iserror: false,
  data: [] as officer[],
  message: "",
};

interface officer {
  id: number;
   "full_name": String
    "email": String
    "password": String
    "address": String
    "rank": String
  
    "station_id": String
    "badgeNumber": String
    
    "department_id": number
    "createdAt": String
    "updatedAt": String
    "phone": String
  
}

export const trashofficerfn = createAsyncThunk(
  "/officer/trash",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<trashResponse>(`${Url}/officer/trash`);
      return res.data.result
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);

export const trashofficerSlice= createSlice({
  name: "all officers ",
  reducers: {},
  initialState,
  extraReducers(builder) {
    // Pending Case
    builder.addCase(trashofficerfn.pending, (state, action) => ({
      ...initialState,
      isLoading: true,
    }));
    builder.addCase(trashofficerfn.fulfilled, (state, action) => ({
      ...initialState,
      IsSUccess: true,
      data: action.payload,
    }));
    builder.addCase(trashofficerfn.rejected, (state, action) => ({
      ...initialState,
      iserror: true,
      message: String(action.payload),
    }));
  },
});