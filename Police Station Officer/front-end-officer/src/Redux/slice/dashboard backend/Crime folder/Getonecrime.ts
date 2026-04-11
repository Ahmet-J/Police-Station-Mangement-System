import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "@/interface"

interface onecrimeResponse{
    data : Crime
    
}

interface Crime {
    data: boolean;
    id: number;
    crime_type: string;
    description: string;
    crime_date: string;
    reported_at: string;
    full_name: string;
    age: number;
    gender: string;
    is_deleted: boolean;
    case_id: number;
    reporting_id: number;
    officer_id: number;
    createdAt: string;
    updatedAt: string;
}

const initialState = {
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: "",
  data: {} as Crime,
};

export const getonecrimefn = createAsyncThunk(
  "/case/one/:id",
  async (id: any, { rejectWithValue }) => {
    try {
      const res = await axios.get<onecrimeResponse>(`${Url}/crime/one/${id}`);
      return res.data.data
    } catch (error) {
      if (error instanceof axios.AxiosError) {
        return rejectWithValue(error.response?.data.message || Errormesg);
      }
      return rejectWithValue(Errormesg);
    }
  },
);

export const  getonecrimeSlice  = createSlice({
  name: "one crime",
  reducers: {
    resetgetonecrimeState : () => initialState
  },
  initialState,
  extraReducers(builder) {
    // Pending Case
    builder
      .addCase(getonecrimefn .pending, () => ({
        ...initialState,
        isLoading: true,
      }))
      .addCase(getonecrimefn  .fulfilled, (_, action) => ({
        ...initialState,
        isSuccess: true,
        data: action.payload,
      }))
      .addCase(getonecrimefn .rejected, (_, action) => ({
        ...initialState,
        isError: true,
        message: String(action.payload),
      }));
  },
});



export const {resetgetonecrimeState} = getonecrimeSlice.actions