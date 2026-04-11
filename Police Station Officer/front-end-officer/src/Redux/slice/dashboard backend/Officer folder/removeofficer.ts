



import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { Url  , Errormesg } from "../../../../interface";


const initialState = {
    isLoading : false,
    isSuccess : false,
    isError : false,
    message : '',
    data : {}
}


export const removingofficerfn = createAsyncThunk(
    '/department/delete',
    async(id : any , { rejectWithValue}) => {
        try {
           const res = await axios.put(`${Url}/officer/remove/${id}`) 
           return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const removingofficerSlice =  createSlice({
    name : 'deleting sdepartment',
    reducers : {
        resetupdateofficerState : () => initialState
    },
    initialState,
    extraReducers(builder) {
        // Pending CAse
        builder.addCase(removingofficerfn.pending , () => ({
            ...initialState,
            isLoading : true
        }))
        // Fullfileed Case 
        .addCase(removingofficerfn.fulfilled , (state , action) => ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        // rejecetd case 
        .addCase(removingofficerfn.rejected , (state , action) => ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})

export const { resetupdateofficerState} =  removingofficerSlice.actions