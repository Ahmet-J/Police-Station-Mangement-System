import { createAsyncThunk , createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url , Errormesg } from "../../../../interface";


const initialState = {
    isLoading : false,
    isSuccess : false,
    isError : false,
    message : '',
    data : {}
}


export const updateofficerFn = createAsyncThunk(
    '/update/:id',
    async(data : any , {rejectWithValue}) => {
        try {
            const res = await axios.put(`${Url}/officer/update/${data.id}` , data)
            return res.data
            
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)



export const updateofficerSlice = createSlice({
    name : 'update student',
    reducers : {
       resetUpdateofficer : () => initialState
    },
    initialState,
    extraReducers(builder) {
        builder.addCase(updateofficerFn  .pending , () => ({
            ...initialState,
            isLoading : true
        }))
        .addCase(updateofficerFn .fulfilled , (_ , action) => ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        .addCase(updateofficerFn  .rejected , (_ , action) => ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})


export const { resetUpdateofficer } = updateofficerSlice.actions