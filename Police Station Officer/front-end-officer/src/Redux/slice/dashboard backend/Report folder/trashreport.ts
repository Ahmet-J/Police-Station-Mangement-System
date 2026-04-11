import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "@/interface"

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
  "id": number;
  "report_number": string,
    "title": string,
    "details": string,
    "report_type": string,
    "full_name": string,
    "reporter_type": string,
    "case_id": number
   
  
}

export const trashreportfn = createAsyncThunk(
  "/report/trash",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<trashResponse>(`${Url}/report/trash`);
      return res.data.result
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);

export const trashreportSlice = createSlice({
  name: "all report ",
  reducers: {},
  initialState,
  extraReducers(builder) {
    // Pending Case
    builder.addCase(trashreportfn.pending, (state, action) => ({
      ...initialState,
      isLoading: true,
    }));
    builder.addCase(trashreportfn.fulfilled, (state, action) => ({
      ...initialState,
      IsSUccess: true,
      data: action.payload,
    }));
    builder.addCase(trashreportfn.rejected, (state, action) => ({
      ...initialState,
      iserror: true,
      message: String(action.payload),
    }));
  },
});