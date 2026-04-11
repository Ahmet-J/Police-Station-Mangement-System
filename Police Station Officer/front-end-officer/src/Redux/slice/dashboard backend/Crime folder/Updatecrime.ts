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


export const updatecrimeFn = createAsyncThunk(
    '/update/:id',
    async(data : any , {rejectWithValue}) => {
        try {
            const res = await axios.put(`${Url}/crime/update/${data.id}` , data)
            return res.data
            
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)



export const updatecrimeSlice = createSlice({
    name : 'update student',
    reducers : {
      resetUpdatecrime : () => initialState
    },
    initialState,
    extraReducers(builder) {
        builder.addCase(updatecrimeFn .pending , () => ({
            ...initialState,
            isLoading : true
        }))
        .addCase(updatecrimeFn .fulfilled , (_ , action) => ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        .addCase(updatecrimeFn .rejected , (_ , action) => ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})


export const { resetUpdatecrime } = updatecrimeSlice  .actions