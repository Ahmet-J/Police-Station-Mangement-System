import { Url, Errormesg } from "@/interface"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface trashdetentionResponse {
    success: boolean;
    result: trashdetention[];
}

const initialState = {
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: "",
    data: [] as trashdetention[]
};

interface trashdetention {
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


export const trashdetentionfn = createAsyncThunk(
  "/detentiontrash",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<trashdetentionResponse>(`${Url}/detention/trash`);
      return res.data.result
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);

export const trashdetentionSlice = createSlice({
    name: 'trashdetention',
    initialState,
    reducers: {
        resettrashdetention: () => initialState
    },
   extraReducers: (builder) => {
  builder
    .addCase(trashdetentionfn.pending, (state) => {
      state.isLoading = true;
      state.isSuccess = false;
      state.isError = false;
      state.message = "";
    })
    .addCase(trashdetentionfn.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.isError = false;
      state.data = action.payload;
      state.message = "";
    })
    .addCase(trashdetentionfn.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = true;
      state.message = action.payload as string;
      state.data = [];
    });
}

});

export const { resettrashdetention } = trashdetentionSlice.actions;
