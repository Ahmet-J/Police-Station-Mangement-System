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


export const updatereportFn = createAsyncThunk(
    '/update/:id',
    async(data : any , {rejectWithValue}) => {
        try {
            const res = await axios.put(`${Url}/report/update/${data.id}` , data)
            return res.data
            
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)



export const updatereportSlice = createSlice({
    name : 'update student',
    reducers : {
       resetreportofficer : () => initialState
    },
    initialState,
    extraReducers(builder) {
        builder.addCase(updatereportFn .pending , () => ({
            ...initialState,
            isLoading : true
        }))
        .addCase(updatereportFn.fulfilled , (_ , action) => ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        .addCase(updatereportFn .rejected , (_ , action) => ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})


export const { resetreportofficer } = updatereportSlice.actions