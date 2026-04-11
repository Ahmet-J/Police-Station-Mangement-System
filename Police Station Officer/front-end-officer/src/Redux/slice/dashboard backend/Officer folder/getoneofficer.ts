import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "../../../../interface";

interface oneofficerResponse{
    data : officer
}

interface officer {
  isActive: undefined;
    // isActive: number;
    // isActive: boolean;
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

const initialState = {
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: "",
  data: {} as officer,
};

export const getoneofficerfn = createAsyncThunk(
  "/student/one/:id",
  async (id: any, { rejectWithValue }) => {
    try {
      const res = await axios.get<oneofficerResponse>(`${Url}/officer/one/${id}`);
      return res.data.data
    } catch (error) {
      if (error instanceof axios.AxiosError) {
        return rejectWithValue(error.response?.data.message || Errormesg);
      }
      return rejectWithValue(Errormesg);
    }
  },
);

export const getoneofficerSlice  = createSlice({
  name: "one department",
  reducers: {},
  initialState,
  extraReducers(builder) {
    // Pending Case
    builder
      .addCase(getoneofficerfn .pending, () => ({
        ...initialState,
        isLoading: true,
      }))
      .addCase(getoneofficerfn .fulfilled, (_, action) => ({
        ...initialState,
        isSuccess: true,
        data: action.payload,
      }))
      .addCase(getoneofficerfn.rejected, (_, action) => ({
        ...initialState,
        isError: true,
        message: String(action.payload),
      }));
  },
});