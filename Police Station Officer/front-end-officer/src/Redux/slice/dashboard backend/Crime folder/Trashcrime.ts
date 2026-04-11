import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "@/interface"

interface trashcrimeResponse {
    success : boolean,
    result : trash[]
}

const initialState = {
  isLoading: false,
  IsSUccess: false,
  iserror: false,
  data: [] as trash[],
  message: "",
};

interface trash{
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

export const trashcrimefn = createAsyncThunk(
  "/officer/trash",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<trashcrimeResponse>(`${Url}/crime/trash`);
      return res.data.result
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);

export const trashcrimeSlice= createSlice({
  name: "all crimes ",
  reducers: {},
  initialState,
  extraReducers(builder) {
    // Pending Case
    builder.addCase(trashcrimefn.pending, (state, action) => ({
      ...initialState,
      isLoading: true,
    }));
    builder.addCase(trashcrimefn.fulfilled, (state, action) => ({
      ...initialState,
      IsSUccess: true,
      data: action.payload,
    }));
    builder.addCase(trashcrimefn.rejected, (state, action) => ({
      ...initialState,
      iserror: true,
      message: String(action.payload),
    }));
  },
});