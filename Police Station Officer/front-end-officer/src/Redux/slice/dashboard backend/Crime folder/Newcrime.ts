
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


export const creatingcrimefn = createAsyncThunk (
    'case/create',
    async(data : any, {rejectWithValue}) => {
        try {
            const res = await axios.post(`${Url}/crime/create`, data)
            return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue (Errormesg)
        }
    }
)


export const creatingcrimeSlice = createSlice ({
    name : 'creating crime',
    reducers : {
        resetcrimeState : () => initialState
    },
    initialState,
    extraReducers(builder) {
        // pending case
        builder.addCase(creatingcrimefn.pending , (state) =>({
            ...initialState,
            isLoading : true
        }))
        //  Success case
        .addCase(creatingcrimefn.fulfilled , (state , action)=> ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        // rejected
        .addCase(creatingcrimefn.rejected , (state , action)=> ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))

    }
})

export const {resetcrimeState} = creatingcrimeSlice.actions