import { Url, Errormesg } from "@/interface"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: '',
    data: {}
};

export const restoringdetentionfn = createAsyncThunk(
    'detention/restore',
    async (id: number, { rejectWithValue }) => {
        try {
            const res = await axios.put(`${Url}/detention/restore/${id}`);
            return res.data;
        } catch (error) {
            if (error instanceof axios.AxiosError) {
                return rejectWithValue(error.response?.data.message || Errormesg);
            }
            return rejectWithValue(Errormesg);
        }
    }
);

export const restoringdetentionSlice = createSlice({
    name: 'restoringdetention',
    initialState,
    reducers: {
        resetrestoringdetention: () => initialState
    },
    extraReducers: (builder) => {
        builder
            // PENDING CASE - THIS WAS MISSING!
            .addCase(restoringdetentionfn.pending, (state) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
                state.message = '';
            })
            .addCase(restoringdetentionfn.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.isError = false;
                state.data = action.payload;
                state.message = '';
            })
            .addCase(restoringdetentionfn.rejected, (state, action) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = action.payload as string;
                state.data = {};
            });
    }
});

export const { resetrestoringdetention } = restoringdetentionSlice.actions;
export default restoringdetentionSlice.reducer;