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


export const creatingreportfn = createAsyncThunk (
    'department/new',
    async(data : any , {rejectWithValue})=> {
        try {
            const res = await axios.post(`${Url}/report/create`, data)
            return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const creatingreportSlice  = createSlice({
    name : 'creating report',
    reducers : {
      resetreportState: () => initialState
    },
    initialState,
    extraReducers(builder) {
        // pending case
        builder.addCase(creatingreportfn .pending , (state) =>({
            ...initialState,
            isLoading : true
        }))

        // success case
        .addCase(creatingreportfn .fulfilled , (state , action)=> ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        // rejected case
        .addCase(creatingreportfn.rejected , (state , action)=> ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})



export const { resetreportState} =  creatingreportSlice .actions