import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { loadUserAPI, loginAPI, registerAPI, updateProfileAPI } from "./authApi"


const initialState = {
    user : null,
    token : localStorage.getItem('token') || null,
    role : localStorage.getItem('role') || null,
    isAuthenticated : !!localStorage.getItem('token'),

    status : "idle",
    error :null
}


export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async(credential,thunkAPI) =>{
        try {
            return await loginAPI(credential)
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data.message || "Login failed"
            )
        }
    }
)

export const registerUser = createAsyncThunk(
    'auth/registerUser',
    async(formData,thunkAPI) =>{
        try {
      return await registerAPI(formData)
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Registration failed"
            )
        }
    }
)

export const loadUser = createAsyncThunk(
    '/auth/loadUser',
    async(_,thunkAPI)=>{
        try {
            return await loadUserAPI()
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Session expired"
            )
        }
    }
)

export const updateProfile = createAsyncThunk(
    '/auth/updateProfile',
    async(formData,thunkAPI)=>{
        try {
         return await updateProfileAPI(formData);
        } catch (error) {
            console.log(error);
            return thunkAPI.rejectWithValue("Profile update failed")
            
        }
    }
)

const authSlice = createSlice({
    name:'auth',
    initialState,
    reducers :{
        logout : (state)=>{
            state.user = null;
            state.token = null;
            state.role = null;
            state.isAuthenticated = false;

            localStorage.removeItem('token');
            localStorage.removeItem('role')
        }
    },

    extraReducers :(builder)=>{
        builder
         .addCase(loadUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })

        .addCase(loadUser.fulfilled,(state,action)=>{
            state.status ='succeeded'
            // Backend returns user object directly
            state.user = action.payload;
            state.token = localStorage.getItem('token');
            state.role = action.payload?.role || null;
            state.isAuthenticated = true;
        })

        .addCase(loadUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Session expired'
        state.user = null
        state.token = null
        state.role = null
        state.isAuthenticated = false
        localStorage.removeItem('token')
        localStorage.removeItem('role')
      })






        .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload.user
        state.token = action.payload.token
        state.role = action.payload.user.role
        state.isAuthenticated = true

        localStorage.setItem('token', action.payload.token)
        localStorage.setItem('role', action.payload.user.role)
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
         state.user = null
  state.role = null
  state.isAuthenticated = false
  localStorage.removeItem('token')
  localStorage.removeItem('role')
      })



      .addCase(registerUser.pending,(state)=>{
        state.status = 'loading';
        state.error = null;
        
      })
      .addCase(registerUser.fulfilled,(state,action)=>{
        state.status = 'succeeded';
        state.error = null
      state.registerMessage = action.payload.message;

      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })



      .addCase(updateProfile.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })

      .addCase(updateProfile.fulfilled,(state,action)=>{
        state.status = 'succeeded'

        state.user = action.payload;
        state.role = action.payload?.role || null;
        state.error = null
      })

      .addCase(updateProfile.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Profile update failed'
      })
    }
})

export const {logout} = authSlice.actions;
export default authSlice.reducer