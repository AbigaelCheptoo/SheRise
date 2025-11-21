// src/features/resource/resourceSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import resourceService from "./resourceService";

// Async thunk to fetch all resources
export const fetchResources = createAsyncThunk(
  "resource/fetchResources",
  async (_, thunkAPI) => {
    try {
      return await resourceService.getResources();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to fetch resources");
    }
  }
);

// Async thunk to create a resource
export const addResource = createAsyncThunk(
  "resource/addResource",
  async ({ resourceData, token }, thunkAPI) => {
    try {
      return await resourceService.createResource(resourceData, token);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to create resource");
    }
  }
);

// Async thunk to delete a resource
export const removeResource = createAsyncThunk(
  "resource/removeResource",
  async ({ id, token }, thunkAPI) => {
    try {
      return await resourceService.deleteResource(id, token);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to delete resource");
    }
  }
);

const resourceSlice = createSlice({
  name: "resource",
  initialState: {
    resources: [],
    isLoading: false,
    isError: false,
    message: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchResources.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchResources.fulfilled, (state, action) => {
        state.isLoading = false;
        state.resources = action.payload;
      })
      .addCase(fetchResources.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Add
      .addCase(addResource.fulfilled, (state, action) => {
        state.resources.push(action.payload);
      })
      // Remove
      .addCase(removeResource.fulfilled, (state, action) => {
        state.resources = state.resources.filter((res) => res._id !== action.payload._id);
      });
  },
});

export default resourceSlice.reducer;
