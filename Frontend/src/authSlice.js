import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import axiosClient from './utils/axiosClient'

export const registerUser=createAsyncThunk(
    'authen/register',
    async(userData, {rejectWithValue})=>{
        try{
            const response=await axiosClient.post('/user/register', userData);
            return response.data.user  //backend se jo data aaya payload me chala jayega
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message || err.message || "Unknown error");
        }
    }
)
export const loginUser=createAsyncThunk(
    'authen/login',
    async(credentials, {rejectWithValue})=>{
        try{
            const response=await axiosClient.post('/user/login',credentials);
            return response.data.user;
        } 
        catch(err){
            return rejectWithValue(err.response?.data?.message || err.message || "Unknown error");
        }
    }
)
export const checkAuth=createAsyncThunk(
    'authen/check',
    async(_,{rejectWithValue})=>{
        try{
            const response=await axiosClient.get('/user/check');
            return response.data.user;
        } 
        catch(err){
            return rejectWithValue(err.response?.data?.message || err.message || "Unknown error");
        }
    }
)
export const logoutUser=createAsyncThunk(
    'authen/logout',
    async(_,{rejectWithValue})=>{
        try{
            const response=await axiosClient.post('/user/logout');
            return null; //payload me null gaya
        }
        catch(err){
            return rejectWithValue(err.response?.data?.message || err.message || "Unknown error")
        }
    }
)


const authSlice=createSlice({
    name:'authen',
    initialState:{
        user:null,
        isAuthenticated:false,
        loading:false,
        error:null,
    },
    reducer:{},
    extraReducers:(builder)=>{
        builder
            //Register User cases
            .addCase(registerUser.pending, (state)=>{
                state.loading=true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state,action)=>{
                state.user=action.payload;
                state.loading=false;
                state.isAuthenticated=!!action.payload;

            })
            .addCase(registerUser.rejected ,(state,action)=>{
                state.loading=false;
                state.error=action?.payload || 'some error occured';
                state.isAuthenticated=false;
                state.user=null;
            })


             // Login User Cases
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = !!action.payload;
                state.user = action.payload;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Something went wrong';
                state.isAuthenticated = false;
                state.user = null;
            })

            // Check Auth Cases
            .addCase(checkAuth.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = !!action.payload;
                state.user = action.payload;
            })
            .addCase(checkAuth.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Something went wrong';
                state.isAuthenticated = false;
                state.user = null;
            })


            // Logout User Cases
            .addCase(logoutUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.loading = false;
                state.user = null;
                state.isAuthenticated = false;
                state.error = null;
            })
            .addCase(logoutUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Something went wrong';
                state.isAuthenticated = false;
                state.user = null;
            });

    }
})

export default authSlice.reducer;
