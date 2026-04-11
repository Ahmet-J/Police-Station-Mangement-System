import { createAsyncThunk , createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "@/interface"

const initialState = {
    isLoading : false,
    isSuccess : false,
    isError : false,
    message : '',
    data : {}
}


export const updatedetentionFn = createAsyncThunk(
    '/update/:id',
    async(data : any , {rejectWithValue}) => {
        try {
            const res = await axios.put(`${Url}/detention/update/${data.id}` , data)
            return res.data
            
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)



export const updatedetentionSlice = createSlice({
    name : 'update detention',
    reducers : {
      resetUpdatedetention : () => initialState
    },
    initialState,
    extraReducers(builder) {
        builder.addCase(updatedetentionFn  .pending , () => ({
            ...initialState,
            isLoading : true
        }))
        .addCase(updatedetentionFn  .fulfilled , (_ , action) => ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        .addCase(updatedetentionFn  .rejected , (_ , action) => ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})


export const { resetUpdatedetention } = updatedetentionSlice   .actions