import {configureStore} from "@reduxjs/toolkit"
import counterReducer from "./counterSlice"
import usersReducer from "./userSlice"
import newuserReducer from "./newuser"
import postReducer from "./postSlice"

const store=configureStore({

    reducer:{
        counter : counterReducer,
        users:usersReducer,
        newuser:newuserReducer,
        posts:postReducer,
    }
})

export default store