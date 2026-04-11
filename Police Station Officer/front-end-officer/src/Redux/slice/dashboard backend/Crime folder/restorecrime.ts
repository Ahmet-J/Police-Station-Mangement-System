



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


export const retorecrimefn = createAsyncThunk(
    '/crime/restore',
    async(id : any , { rejectWithValue}) => {
        try {
           const res = await axios.put(`${Url}/crime/restore/${id}`) 
           return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const retorecrimeSlice =  createSlice({
    name : 'restoring case',
    reducers : {
        resetupdatecrimeState : () => initialState
    },
    initialState,
    extraReducers(builder) {
        // Pending CAse
        builder.addCase(retorecrimefn .pending , () => ({
            ...initialState,
            isLoading : true
        }))
        // Fullfileed Case 
        .addCase(retorecrimefn .fulfilled , (state , action) => ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        // rejecetd case 
        .addCase(retorecrimefn.rejected , (state , action) => ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})

export const { resetupdatecrimeState} =   retorecrimeSlice .actions