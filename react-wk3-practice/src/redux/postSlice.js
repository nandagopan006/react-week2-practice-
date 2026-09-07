// import { createSlice } from "@reduxjs/toolkit";
// import { createAsyncThunk } from "@reduxjs/toolkit";

// const initialState={
//     data:[],
//     loading:false,
//     error:null
// }

// export const fetchPosts=createAsyncThunk(
//     "posts/fetchPosts",

//     async ()=> {

//         const response = await  fetch("https://jsonplaceholder.typicode.com/posts");

//         if (!response.ok) {
//             throw new Error("Failed to fetch posts")
//         }

//         const data = await response.json();

//         return data
//     }
// )

// const postSlice=createSlice({

//     name :"posts",
//     initialState,

//     reducers:{

//     },
//     extraReducers : 
//         (builder)=> {
//             builder.addCase(fetchPosts.pending,(state)=>{

//                 state.loading=true;
//                 state.error=null;
//             }  ),
            
//             builder.addCase(fetchPosts.fulfilled , (state,action) => {
//                 state.loading=false;
//                 state.error=null;
//                 state.data=action.payload
//             }),
//             builder.addCase(fetchPosts.rejected , (state,action)=>{
//                 state.error= action.error.message;
//                 state.loading=false
//             })
              
//             }


        
        
//     }


// )

// export default postSlice.reducer


import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";

const initialState ={
    data:[],
    loading:false,
    error:null,

}
export const createPost=createAsyncThunk(
    "post/createPost",
    async (postData) =>{
        const response =await fetch("https://jsonplaceholder.typicode.com/posts",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(postData)
            }
        )
        if (!response.ok){
                throw new Error("Failed to create post")
   
            }
            const data =await response.json()

                return data

    }
)

export const fetchPosts=createAsyncThunk(
    "post/fetchPosts",
    async () => {
        const response=await fetch("https://jsonplaceholder.typicode.com/posts",
            {
                method:"GET",
            headers:{"Content-Type":"application/json"},

            }
        )

        if (!response.ok){
            throw new Error("not getting the post")
        }
        const data = await response.json()

        return data;
    }
)

const postSlice=createSlice({
    name:"posts",
    initialState,

    reducers:{},

    extraReducers:
        (builder)=>{
            builder.addCase(createPost.pending,(state)=>{
                state.error=null;
                state.loading=true
            }),
            builder.addCase(createPost.fulfilled,(state,action)=>{
                state.loading =false
                
                state.data=action.payload
            }),
            builder.addCase(createPost.rejected,(state,action)=>{
                state.loading=false  
                state.error= action.error.message
            }),

            builder.addCase(fetchPosts.pending,(state)=> {
                state.error = null
                state.loading=true
                
            }),
            builder.addCase(fetchPosts.fulfilled, (state,action)=> {
                state.error = null
                state.loading=false;
                state.data=action.payload
            }),
            builder.addCase(fetchPosts.rejected,(state,action)=>{
                state.loading=false
                state.error=action.error.message
            })
        }
    

})
export default postSlice.reducer;
