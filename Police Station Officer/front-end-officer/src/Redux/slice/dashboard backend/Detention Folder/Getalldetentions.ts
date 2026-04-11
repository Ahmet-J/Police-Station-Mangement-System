import { Url, Errormesg } from "@/interface"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"








interface detentionResponce {
    success: boolean,
    data: detention[]
}

const initialState = {
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: "",
    data: [] as detention[]
}

interface detention {
    "id":number
   "detention_number": string,
      "full_name": string,
      "mothers_name": string,
      "age": number,
      "gender": string,
      "address": string,
      "arrested_day": string,
      "release_day": string,
      "detention_reason": string,
      "detention_location": string,
      "cell_number":string,
      "description": string,
      "medical_condition": string,
      "lawyer_name": string,
      "lawyer_contact": string,
      "case_id": number
}


export const getalldetentionfn = createAsyncThunk(
    'detention/get',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get<detentionResponce>(`${Url}/detention/get`);
            return res.data.data
        } catch (error) {
            if (error instanceof axios.AxiosError) {
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const getalldetentionSlice = createSlice({
    name: "all detentions ",
    reducers: {},
    initialState,
    extraReducers(builder) {
        // Pending Case
        builder.addCase(getalldetentionfn .pending, (state, action) => ({
            ...initialState,
            isLoading: true,
        }));
        builder.addCase(getalldetentionfn .fulfilled, (state, action) => ({
            ...initialState,
            IsSUccess: true,
            data: action.payload,
        }));
        builder.addCase(getalldetentionfn .rejected, (state, action) => ({
            ...initialState,
            iserror: true,
            message: String(action.payload),
        }));
    },
});