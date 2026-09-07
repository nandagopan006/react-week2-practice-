import { createSlice } from "@reduxjs/toolkit";import { logout } from "./authSlice";
const usersSlice = createSlice({

    name:"users",

    initialState : {
        users:[]

    },

    reducers : {
        addUser : (state,action)=> { 
            state.users.push(action.payload)
        }
    },
    extraReducers : (builder)=> {
        builder.addCase(logout,(state)=>{
            state.users=[]
        })
    }
    }
)
export const { addUser } = usersSlice.actions;
export default usersSlice.reducer;

