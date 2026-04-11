import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "@/interface"

interface onereportResponse{
    data : officer
}

interface officer {
    // isActive: number;
    // isActive: boolean;
      "id": number
    "report_number": string,
    "title": string,
    "details": string,
    "report_type": string,
    "full_name": string,
    "reporter_type": string,
    "case_id": number
  
}

const initialState = {
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: "",
  data: {} as officer,
};

export const getonereportfn = createAsyncThunk(
  "/student/one/:id",
  async (id: any, { rejectWithValue }) => {
    try {
      const res = await axios.get<onereportResponse>(`${Url}/report/one/${id}`);
      return res.data.data
    } catch (error) {
      if (error instanceof axios.AxiosError) {
        return rejectWithValue(error.response?.data.message || Errormesg);
      }
      return rejectWithValue(Errormesg);
    }
  },
);

export const getonereportSlice  = createSlice({
  name: "one report",
  reducers: {},
  initialState,
  extraReducers(builder) {
    // Pending Case
    builder
      .addCase(getonereportfn .pending, () => ({
        ...initialState,
        isLoading: true,
      }))
      .addCase(getonereportfn .fulfilled, (_, action) => ({
        ...initialState,
        isSuccess: true,
        data: action.payload,
      }))
      .addCase(getonereportfn.rejected, (_, action) => ({
        ...initialState,
        isError: true,
        message: String(action.payload),
      }));
  },
});