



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


export const retoreofficerfn = createAsyncThunk(
    '/officer/restore',
    async(id : any , { rejectWithValue}) => {
        try {
           const res = await axios.put(`${Url}/officer/restore/${id}`) 
           return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const retoreofficerSlice =  createSlice({
    name : 'restoring officer',
    reducers : {
        resetupdateofficerState : () => initialState
    },
    initialState,
    extraReducers(builder) {
        // Pending CAse
        builder.addCase(retoreofficerfn .pending , () => ({
            ...initialState,
            isLoading : true
        }))
        // Fullfileed Case 
        .addCase(retoreofficerfn .fulfilled , (state , action) => ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        // rejecetd case 
        .addCase(retoreofficerfn .rejected , (state , action) => ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})

export const { resetupdateofficerState} =  retoreofficerSlice.actions