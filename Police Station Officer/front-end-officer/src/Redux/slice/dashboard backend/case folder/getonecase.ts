import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "@/interface"

interface onecaseResponse{
    data : Case
}

interface Case {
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

const initialState = {
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: "",
  data: {} as Case,
};

export const getonecasefn = createAsyncThunk(
  "/case/one/:id",
  async (id: any, { rejectWithValue }) => {
    try {
      const res = await axios.get<onecaseResponse>(`${Url}/case/one/${id}`);
      return res.data.data
    } catch (error) {
      if (error instanceof axios.AxiosError) {
        return rejectWithValue(error.response?.data.message || Errormesg);
      }
      return rejectWithValue(Errormesg);
    }
  },
);

export const getonecaseSlice  = createSlice({
  name: "one department",
  reducers: {
    resetgetonecaseState : () => initialState
  },
  initialState,
  extraReducers(builder) {
    // Pending Case
    builder
      .addCase(getonecasefn  .pending, () => ({
        ...initialState,
        isLoading: true,
      }))
      .addCase(getonecasefn  .fulfilled, (_, action) => ({
        ...initialState,
        isSuccess: true,
        data: action.payload,
      }))
      .addCase(getonecasefn .rejected, (_, action) => ({
        ...initialState,
        isError: true,
        message: String(action.payload),
      }));
  },
});

export const {resetgetonecaseState} = getonecaseSlice.actions