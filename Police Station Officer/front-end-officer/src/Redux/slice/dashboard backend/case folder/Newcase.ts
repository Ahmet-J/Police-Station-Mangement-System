import { Errormesg, Url } from "@/interface"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"




const initialState = {
    isLoading : false,
    isSuccess : false,
    isError : false,
    message : "",
    data : {}
}


export const creatingcasefn = createAsyncThunk (
    'case/create',
    async(data : any, {rejectWithValue}) => {
        try {
            const res = await axios.post(`${Url}/case/create`, data)
            return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue (Errormesg)
        }
    }
)


export const creatingcaseSlice = createSlice ({
    name : 'creating case',
    reducers : {
        resetcaseState : () => initialState
    },
    initialState,
    extraReducers(builder) {
        // pending case
        builder.addCase(creatingcasefn.pending , (state) =>({
            ...initialState,
            isLoading : true
        }))
        //  Success case
        .addCase(creatingcasefn.fulfilled , (state , action)=> ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        // rejected
        .addCase(creatingcasefn.rejected , (state , action)=> ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))

    }
})

export const {resetcaseState} = creatingcaseSlice.actions