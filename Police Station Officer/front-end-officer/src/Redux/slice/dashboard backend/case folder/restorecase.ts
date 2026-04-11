



import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "@/interface"


const initialState = {
    isLoading : false,
    isSuccess : false,
    isError : false,
    message : '',
    data : {}
}


export const retorecasefn = createAsyncThunk(
    '/case/restore',
    async(id : any , { rejectWithValue}) => {
        try {
           const res = await axios.put(`${Url}/case/restore/${id}`) 
           return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const retorecaseSlice =  createSlice({
    name : 'restoring case',
    reducers : {
        resetupdatecasesState : () => initialState
    },
    initialState,
    extraReducers(builder) {
        // Pending CAse
        builder.addCase(retorecasefn .pending , () => ({
            ...initialState,
            isLoading : true
        }))
        // Fullfileed Case 
        .addCase(retorecasefn .fulfilled , (state , action) => ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        // rejecetd case 
        .addCase(retorecasefn.rejected , (state , action) => ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})

export const { resetupdatecasesState} =  retorecaseSlice .actions