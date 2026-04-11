import { Errormesg, Url } from "@/interface"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"








interface officerResponce {
    success: boolean,
    result: Officer[]
}

const initialState = {
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: "",
    data: [] as Officer[]
}

interface Officer {

    "id": number
    "full_name": String
    "email": String
    "password": String
    "address": String
    "rank": String
  
    "station_id": String
    "badgeNumber": String
    
    "department_id": number
    "createdAt": String
    "updatedAt": String
    "phone": String
}


export const getallofficersfn = createAsyncThunk(
    'department/get',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get<officerResponce>(`${Url}/officer/get`);
            return res.data.result
        } catch (error) {
            if (error instanceof axios.AxiosError) {
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const getallofficersSlice = createSlice({
    name: "all officers ",
    reducers: {},
    initialState,
    extraReducers(builder) {
        // Pending Case
        builder.addCase(getallofficersfn.pending, (state, action) => ({
            ...initialState,
            isLoading: true,
        }));
        builder.addCase(getallofficersfn.fulfilled, (state, action) => ({
            ...initialState,
            IsSUccess: true,
            data: action.payload,
        }));
        builder.addCase(getallofficersfn.rejected, (state, action) => ({
            ...initialState,
            iserror: true,
            message: String(action.payload),
        }));
    },
});