import { Errormesg, Url } from "@/interface"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"








interface reportResponce {
    success: boolean,
    data: Report[]
}

const initialState = {
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: "",
    data: [] as Report[]
}

interface Report {
    isActive: any
    "id": number
    "report_number": string,
    "title": string,
    "details": string,
    "report_type": string,
    "full_name": string,
    "reporter_type": string,
    "case_id": number
}


export const getallreportfn = createAsyncThunk(
    'department/get',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get<reportResponce>(`${Url}/report/get`);
            return res.data.data
        } catch (error) {
            if (error instanceof axios.AxiosError) {
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const getallreportSlice = createSlice({
    name: "all reports ",
    reducers: {},
    initialState,
    extraReducers(builder) {
        // Pending Case
        builder.addCase(getallreportfn.pending, (state, action) => ({
            ...initialState,
            isLoading: true,
        }));
        builder.addCase(getallreportfn.fulfilled, (state, action) => ({
            ...initialState,
            IsSuccess: true,
            data: action.payload,
        }));
        builder.addCase(getallreportfn.rejected, (state, action) => ({
            ...initialState,
            isError: true,
            message: String(action.payload),
        }));
    },
});