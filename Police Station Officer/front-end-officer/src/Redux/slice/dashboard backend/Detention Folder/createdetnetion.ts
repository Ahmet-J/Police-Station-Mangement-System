import { Url, Errormesg } from "@/interface"

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"




const initialState = {
    isLoading : false,
    isSuccess : false,
    isError : false,
    message : "",
    data : {}
}


export const creatingdetentionfn = createAsyncThunk (
    'detention/new',
    async(data : any , {rejectWithValue})=> {
        try {
            const res = await axios.post(`${Url}/detention/create`, data)
            return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const creatingdetentionSlice  = createSlice({
    name : 'creating detention',
    reducers : {
      resetdetentionState: () => initialState 
    },
    initialState,
    extraReducers(builder) {
        // pending case
        builder.addCase(creatingdetentionfn .pending , (state) =>({
            ...initialState,
            isLoading : true
        }))

        // success case
        .addCase(creatingdetentionfn .fulfilled , (state , action)=> ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        // rejected case
        .addCase(creatingdetentionfn .rejected , (state , action)=> ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})



export const { resetdetentionState} =  creatingdetentionSlice.actions