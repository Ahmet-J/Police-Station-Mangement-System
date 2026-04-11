import { Url, Errormesg } from "@/interface"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface CrimeResponse {
    success: boolean;
    data: Crime[];
}

interface Crime {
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
    data: [] as Crime[]
};

export const getallcrimefn = createAsyncThunk(
    'crime/get',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get<CrimeResponse>(`${Url}/crime/get`);
            return res.data.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                return rejectWithValue(error.response?.data?.message || Errormesg);
            }
            return rejectWithValue(Errormesg);
        }
    }
);

export const getallcrimeSlice = createSlice({
    name: "getallcrime",
    initialState,
    reducers: {
        resetgetallcrime: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = "";
            state.data = [];
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getallcrimefn.pending, (state) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
                state.message = "";
            })
            .addCase(getallcrimefn.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.isError = false;
                state.data = action.payload;
                state.message = "";
            })
            .addCase(getallcrimefn.rejected, (state, action) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = String(action.payload);
                state.data = [];
            });
    },
});

export const { resetgetallcrime } = getallcrimeSlice.actions;
export default getallcrimeSlice.reducer;