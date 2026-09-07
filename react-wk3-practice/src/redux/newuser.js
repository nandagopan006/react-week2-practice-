import { createSlice } from "@reduxjs/toolkit";



const newuserSlice=createSlice({
    name:'newuser',
    initialState:{
       newuser: [
      { id: 1, name: 'Nandhu', age: 22 },
      { id: 2, name: 'Arun', age: 25 },
      { id: 3, name: 'Rahul', age: 21 },
    ],
    },

    reducers:{
        addUser : (state,action)=>{
            state.newuser.push(action.payload)
        },

        deleteUser : (state,action)=>{
            state.newuser.filter((u)=> u.id !== action.payload)
        },

       updatedUser: (state,action)=>{
        const user = state.newuser.find((u)=> u.id === action.payload.id)

        if (user){
            Object.assign(user,action.payload)
        }
       }

        },
    }
)

export default newuserSlice.reducer
export const {addUser,deleteUser,updatedUser} = newuserSlice.actions
