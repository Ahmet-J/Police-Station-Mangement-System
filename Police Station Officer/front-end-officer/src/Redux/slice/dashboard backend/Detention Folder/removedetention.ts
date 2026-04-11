import { Url, Errormesg } from "@/interface"
import { createAsyncThunk , createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const initialState = {
    isLoading : false,
    isSuccess : false,
    isError : false,
    message : "",
    data : {}
}

// Camel case
// Snake Case


export const removingdetentionfn= createAsyncThunk(
    'department/remove/:id',
    async(id , {rejectWithValue}) => {
        try {
            const res = await axios.put(`${Url}/detention/remove/${id}`)
            return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)


export const removingdetentionSlice= createSlice({
    name : 'removing student',
    reducers : {
        resetRemovedetentionState : () => initialState
    },
    initialState,
    extraReducers(builder) {
        // Pending Case
        builder.addCase(removingdetentionfn.pending , () => ({
            ...initialState,
            isLoading : true
        }))
        builder.addCase(removingdetentionfn.fulfilled , (state , action) => ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        builder.addCase(removingdetentionfn.rejected , (state , action) => ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})

export const { resetRemovedetentionState } = removingdetentionSlice.actions