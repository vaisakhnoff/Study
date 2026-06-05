import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { deleteUserAPI, fetchUsersAPI, updateUserAPI } from "./userApi";

const initialState= {
    list : [],
    status : 'idle',
    error : null,
}

export const fetchUsers = createAsyncThunk(
    'users/fetchUsers',
    async (search = "",thunkAPI) =>{
        try {
            return fetchUsersAPI(search)
        } catch (error) {
            console.log(error);
            return thunkAPI.rejectWithValue("Failed to fetch users");
            
        }
    }
)

export const deleteUser = createAsyncThunk(
    'users/deleteUser',
    async(id,thunkAPI)=>{
        try {
             await deleteUserAPI(id);
             return id
        } catch (error) {
            console.log(error);
            return thunkAPI.rejectWithValue("Delete failed");
        }
    }
)

export const updateUser = createAsyncThunk(
    'users/updateUser',
    async({id,data},thunkAPI)=>{
        try {
            return updateUserAPI(id,data);
        } catch (error) {
            console.log(error);
            
            return thunkAPI.rejectWithValue("Update failed");
        }
    }
)

const userSlice = createSlice({
    name : 'users',
    initialState,
    reducers : {},
    extraReducers : (builder) =>{
        builder

        .addCase(fetchUsers.fulfilled,(state,action)=>{
            state.list = action.payload;
        })
        .addCase(deleteUser.fulfilled,(state,action)=>{
            state.list = state.list.filter(
                (user)=>user._id !== action.payload
            )
        })

          .addCase(updateUser.fulfilled, (state, action) => {
        state.list = state.list.map((user) =>
          user._id === action.payload._id
      ? action.payload
      : user
  )
})
    }
})

export default userSlice.reducer