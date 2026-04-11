import { Url, Errormesg } from "@/interface"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"








interface casseResponce {
    success: boolean,
    data: Case[]
}

const initialState = {
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: "",
    data: [] as Case[]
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


export const getallcasesfn = createAsyncThunk(
    'case/get',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get<casseResponce >(`${Url}/case/get`);
            return res.data.data
        } catch (error) {
            if (error instanceof axios.AxiosError) {
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const getallcasesSlice= createSlice({
    name: "all officers ",
    reducers: {},
    initialState,
    extraReducers(builder) {
        // Pending Case
        builder.addCase(getallcasesfn .pending, (_state) => ({
            ...initialState,
            isLoading: true,
        }));
        builder.addCase(getallcasesfn .fulfilled, (_state, action) => ({
            ...initialState,
            isSuccess: true,
            data: action.payload,
        }));
        builder.addCase(getallcasesfn .rejected, (_state, action) => ({
            ...initialState,
            isError: true,
            message: String(action.payload),
        }));
    },
});