import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

//An async thunk to fetch users from the given API

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const response = await axios.get(`https://jsonplaceholder.typicode.com/users`);
  return response.data;
});

//Initial state for the slice
const initialState = {
  users: [],
  loading: false,
  error: null,
};

//Creating the slice
const fetchUsersSlice = createSlice({
  name: 'users',
  initialState,
  reducers:{},
  extraReducers: (builder) => {
    builder 
        .addCase(fetchUsers.pending, (state) => {
            state.status = 'loading',
        })
        .addCase(fetchUsers.fulfilled, (state, action) => {
            state.status = 'succeeded';
            state.users = action.payload;
        })
        .addCase(fetchUsers.rejected, (state, action) => {
            state.status = 'failed';
            state.error = action.error.message;
        });
    },
});

export default fetchUsersSlice.reducer;