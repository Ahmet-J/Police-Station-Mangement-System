import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Url, Errormesg } from "@/interface"

interface CountsResponse {
  count: any;
  success: boolean;
  data: number;
  message: string;
}

interface CountsState {
  // userCount: any;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  officerCount: number;
  departmentCount: number;
  detentionCount: number;
  caseCount: number;
  crimeCount: number;
  reportCount: number;
  message: string;
}

const initialState: CountsState = {
    isLoading: false,
    isSuccess: false,
    isError: false,
    officerCount: 0,
    departmentCount: 0,
    detentionCount: 0,
    caseCount: 0,
    crimeCount: 0,
    reportCount:0,
    message: "",
    // userCount: undefined
};

// Fetch Officers Count
export const getallofficerCountFn = createAsyncThunk(
  "/officers/count",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<CountsResponse>(`${Url}/officer/count`);
      return res.data.data;
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);

// Fetch departments Count
export const getalldepartmentCountFn = createAsyncThunk(
  "/department/count",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<CountsResponse>(`${Url}/department/count`);
      return res.data.data;
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);

// Fetch detentions Count
export const getalldetentionCountFn = createAsyncThunk(
  "/detention/count",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<CountsResponse>(`${Url}/detention/count`);
      return res.data.data;
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);

// Fetch case Count
export const getallcaseCountFn = createAsyncThunk(
  "/case/count",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<CountsResponse>(`${Url}/case/count`);
      return res.data.data;
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);

// Fetch crime Count
export const getallcrimeCountFn = createAsyncThunk(
  "/crime/count",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<CountsResponse>(`${Url}/crime/count`);
      return res.data.data;
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);


// Fetch crime Count
export const getallreportCountFn = createAsyncThunk(
  "/report/count",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<CountsResponse>(`${Url}/report/count`);
      return res.data.data;
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);

// Fetch Both Counts
export const getAllCountsFn = createAsyncThunk(
  "/counts/all",
  async (_, { rejectWithValue }) => {
    try {
      const [officerRes, departmentRes, detentionRes, caseRes, crimeRes, reportRes] = await Promise.all([
        axios.get<CountsResponse>(`${Url}/officer/count`),
        axios.get<CountsResponse>(`${Url}/department/count`),
        axios.get<CountsResponse>(`${Url}/detention/count`),
        axios.get<CountsResponse>(`${Url}/case/count`),
        axios.get<CountsResponse>(`${Url}/crime/count`),
        axios.get<CountsResponse>(`${Url}/report/count`)
      ]);
      return {
        officerCount: officerRes.data.data,
        departmentCount: departmentRes.data.data,
        detentionCount: detentionRes.data.data,
        caseCount: caseRes.data.data,
        crimeCount: crimeRes.data.data,
        reportCount: reportRes.data.data
      };
    } catch (error) {
      if (error instanceof axios.AxiosError)
        return rejectWithValue(error.response?.data.message || Errormesg);
      return rejectWithValue(Errormesg);
    }
  }
);

export const countsSlice = createSlice({
  name: "counts",
  reducers: {
    incrementOfficerCount: (state) => {
      state.officerCount += 1;
    },
    decrementOfficerCount: (state) => {
      state.officerCount = Math.max(0, state.officerCount - 1);
    },
    incrementDepartmentCount: (state) => {
      state.departmentCount += 1;
    },
    decrementDepartmentCount: (state) => {
      state.departmentCount = Math.max(0, state.departmentCount - 1);
    },
    incrementDetentionCount: (state) => {
      state.detentionCount += 1;
    },
    decrementDetentionCount: (state) => {
      state.detentionCount = Math.max(0, state.detentionCount - 1);
    },
    incrementCaseCount: (state) => {
      state.caseCount += 1;
    },
    decrementCaseCount: (state) => {
      state.caseCount = Math.max(0, state.crimeCount - 1);
    },
    incrementCrimeeCount: (state) => {
      state.caseCount += 1;
    },
    decrementCrimeCount: (state) => {
      state.caseCount = Math.max(0, state.crimeCount - 1);
    },
      incrementreportCount: (state) => {
      state.caseCount += 1;
    },
    decrementreportCount: (state) => {
      state.caseCount = Math.max(0, state.reportCount - 1);
    },
    resetCountsState: () => initialState,
  },
  initialState,
  extraReducers(builder) {
    // Get Officers Count
    builder
      .addCase(getallofficerCountFn.pending, (state) => ({
        ...state,
        isLoading: true,
      }))
      .addCase(getallofficerCountFn.fulfilled, (state, action) => ({
        ...state,
        isLoading: false,
        isSuccess: true,
        officerCount: action.payload,
      }))
      .addCase(getallofficerCountFn.rejected, (state, action) => ({
        ...state,
        isLoading: false,
        isError: true,
        message: String(action.payload),
      }));

    // Get Departments Count
    builder
      .addCase(getalldepartmentCountFn.pending, (state) => ({
        ...state,
        isLoading: true,
      }))
      .addCase(getalldepartmentCountFn.fulfilled, (state, action) => ({
        ...state,
        isLoading: false,
        isSuccess: true,
        departmentCount: action.payload,
      }))
      .addCase(getalldepartmentCountFn.rejected, (state, action) => ({
        ...state,
        isLoading: false,
        isError: true,
        message: String(action.payload),
      }));

      // get all detention count
      builder
      .addCase(getalldetentionCountFn.pending, (state) => ({
        ...state,
        isLoading: true,
      }))
      .addCase(getalldetentionCountFn.fulfilled, (state, action) => ({
        ...state,
        isLoading: false,
        isSuccess: true,
        detentionCount: action.payload,
      }))
      .addCase(getalldetentionCountFn.rejected, (state, action) => ({
        ...state,
        isLoading: false,
        isError: true,
        message: String(action.payload),
      }));
        // get all cases count
      builder
      .addCase(getallcaseCountFn.pending, (state) => ({
        ...state,
        isLoading: true,
      }))
      .addCase(getallcaseCountFn.fulfilled, (state, action) => ({
        ...state,
        isLoading: false,
        isSuccess: true,
        caseCount: action.payload,
      }))
      .addCase(getallcaseCountFn.rejected, (state, action) => ({
        ...state,
        isLoading: false,
        isError: true,
        message: String(action.payload),
      }));
        // get all crimes count
      builder
      .addCase(getallcrimeCountFn.pending, (state) => ({
        ...state,
        isLoading: true,
      }))
      .addCase(getallcrimeCountFn.fulfilled, (state, action) => ({
        ...state,
        isLoading: false,
        isSuccess: true,
        crimeCount: action.payload,
      }))
      .addCase(getallcrimeCountFn.rejected, (state, action) => ({
        ...state,
        isLoading: false,
        isError: true,
        message: String(action.payload),
      }));
         // get all reports count
      builder
      .addCase(getallreportCountFn.pending, (state) => ({
        ...state,
        isLoading: true,
      }))
      .addCase(getallreportCountFn.fulfilled, (state, action) => ({
        ...state,
        isLoading: false,
        isSuccess: true,
        reportCount: action.payload,
      }))
      .addCase(getallreportCountFn.rejected, (state, action) => ({
        ...state,
        isLoading: false,
        isError: true,
        message: String(action.payload),
      }));

    // Get All Counts
    builder
      .addCase(getAllCountsFn.pending, (state) => ({
        ...state,
        isLoading: true,
      }))
      .addCase(getAllCountsFn.fulfilled, (state, action) => ({
        ...state,
        isLoading: false,
        isSuccess: true,
        officerCount: action.payload.officerCount,
        departmentCount: action.payload.departmentCount,
        detentionCount: action.payload.detentionCount,
        caseCount: action.payload.caseCount,
        crimeCount:action.payload.crimeCount,
        reportCount:action.payload.reportCount
      }))
      .addCase(getAllCountsFn.rejected, (state, action) => ({
        ...state,
        isLoading: false,
        isError: true,
        message: String(action.payload),
      }));
  },
});

export const { incrementOfficerCount, decrementOfficerCount, incrementDepartmentCount, decrementDepartmentCount, incrementDetentionCount, decrementDetentionCount, incrementCaseCount, decrementCaseCount,  incrementCrimeeCount, decrementCrimeCount, incrementreportCount, decrementreportCount , resetCountsState } =
  countsSlice.actions;