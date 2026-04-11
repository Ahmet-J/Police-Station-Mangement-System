import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "@/interface"

interface trashResponse {
    success : boolean,
    result : Case[]
}

const initialState = {
  isLoading: false,
  IsSUccess: false,
  iserror: false,
  data: [] as Case[],
  message: "",
};

interface Case{
   "id": number
    "full_name": String
    "case_number":String
    "title": String
    "description": String
    "crime_type": String
    "age": number
    "status": String
    "reporter_type":String
    "opened_at": String
    "eyewitness": String
    "address": String
    "closed_at": String
    "evidence":String
    "gender": String
    "location": String
    "notes": String
    "phone":String
    "is_deleted": false,
    "officer_id": Number
    "createdAt":String
    "updatedAt": String
  
  
}

export const trashcasefn = createAsyncThunk(
  "/officer/trash",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<trashResponse>(`${Url}/case/trash`);
      return res.data.result
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);

export const trashcaseSlice= createSlice({
  name: "all officers ",
  reducers: {},
  initialState,
  extraReducers(builder) {
    // Pending Case
    builder.addCase(trashcasefn.pending, (state, action) => ({
      ...initialState,
      isLoading: true,
    }));
    builder.addCase(trashcasefn.fulfilled, (state, action) => ({
      ...initialState,
      IsSUccess: true,
      data: action.payload,
    }));
    builder.addCase(trashcasefn.rejected, (state, action) => ({
      ...initialState,
      iserror: true,
      message: String(action.payload),
    }));
  },
});