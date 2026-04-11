import { Errormesg, Url } from "../../../../interface"

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"




const initialState = {
    isLoading : false,
    isSuccess : false,
    isError : false,
    message : "",
    data : {}
}


export const creatingofficerfn = createAsyncThunk (
    'department/new',
    async(data : any , {rejectWithValue})=> {
        try {
            const res = await axios.post(`${Url}/officer/create`, data)
            return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const creatingofficerSlice = createSlice({
    name : 'creating department',
    reducers : {
      resetofficerState: () => initialState
    },
    initialState,
    extraReducers(builder) {
        // pending case
        builder.addCase(creatingofficerfn.pending , (state) =>({
            ...initialState,
            isLoading : true
        }))

        // success case
        .addCase(creatingofficerfn.fulfilled , (state , action)=> ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        // rejected case
        .addCase(creatingofficerfn.rejected , (state , action)=> ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})



export const { resetofficerState} =  creatingofficerSlice .actions