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


export const updatecaseFn = createAsyncThunk(
    '/update/:id',
    async(data : any , {rejectWithValue}) => {
        try {
            const res = await axios.put(`${Url}/case/update/${data.id}` , data)
            return res.data
            
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)



export const updatecaseSlice = createSlice({
    name : 'update student',
    reducers : {
      resetupdatecase : () => initialState
    },
    initialState,
    extraReducers(builder) {
        builder.addCase(updatecaseFn .pending , () => ({
            ...initialState,
            isLoading : true
        }))
        .addCase(updatecaseFn .fulfilled , (_ , action) => ({
            ...initialState,
            isSuccess : true,
            data : action.payload
        }))
        .addCase(updatecaseFn .rejected , (_ , action) => ({
            ...initialState,
            isError : true,
            message : String(action.payload)
        }))
    },
})


export const { resetupdatecase } = updatecaseSlice  .actions