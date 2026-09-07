
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({

    name:"counter",
    initialState:
    {count:0 },

    reducers :{
        increament : (state)=> {
            if( state.count <10){
                      state.count +=1 
            }
          
        },

        decrement : (state)=> {
            if (state.count > 0){state.count -= 1}
            
        },
        reset : (state)=> {
            state.count =0
        },
        increamentbyAmount :(state,action) => {
            state.count += action.payload
        }
    }
})

export const {increament,decrement,reset,increamentbyAmount} = counterSlice.actions

export default counterSlice.reducer
