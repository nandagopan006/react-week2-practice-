// // import {useSelector,useDispatch } from "react-redux"
// // import { useState } from "react";
// // import { increament,decrement,reset,increamentbyAmount } from "./redux/counterSlice";
// // import { setUser ,clearUser,updateUser} from "./redux/userSlice";
// // import { addUser ,deleteUser,updatedUser } from "./redux/newuser";

// // function App(){

// //     const count = useSelector(
// //        (state) => state.counter.count
// //     )
// //     const newuser = useSelector((state)=> state.newuser.newuser)
// //     const dispatch =useDispatch()
// //     const [amount,setAmount] = useState(0)

// //     const user = useSelector((state)=> state.user.user)




// //     return (
// //         <>
// //         <h1>{count}</h1>
// //         <div>

// //         <label > amount input</label>  
// //         <input type="number" placeholder="enter the number" value={amount} onChange={(e)=> setAmount(e.target.value)} />                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       
// //         </div>

// //         <div>
// //             <label >Increse</label>
// //             <button onClick={()=> dispatch(increament())}>+</button>
// //         </div>

// //         <div>
// //             <label >decrease</label>
// //             <button onClick={()=> dispatch(decrement())}>-</button>
// //         </div>
// //          <div>
// //             <label >RESET</label>
// //             <button onClick={()=> dispatch(reset())}>RESET</button>
// //         </div>
// //         <div>
// //             <label >amount</label>
// //             <button onClick={()=> dispatch(increamentbyAmount(Number(amount)))}>Incremenet </button>
// //         </div>
       


// //         <br /><br />
// //         <br />

// //         <div>
// //              <label >User Detials</label>
// //         <button onClick={()=> dispatch(setUser({name :"Nandhu",
// //             age:22
// //         }))}>show</button>

// //         <div>
           
           
// //             <h1>{user?.name}</h1>
// //             <h3>{user?.age}  </h3>
          
// //         </div>
// //         <div>
// //             <label >UpdaTE</label>
// //             <button onClick={()=> dispatch(updateUser({age:27}))}>update</button>
// //         </div>

// //          <div>
// //             <label >Clear the user</label>
// //             <button onClick={()=> dispatch(clearUser())}>Hide</button>
// //         </div>


// //         <br /> <br /> <br />

// //         </div>

// //         <br /> <br /><br /><br /><br />

// //         <div>
// //             <label>Add User</label> 
// //             <button onClick={()=> dispatch(addUser({
// //                 name:"Nandhu",age : 12
// //             }))}>add user</button>
// //         </div>
// //         <div>
// //             <label>read</label>
// //             {newuser.map((u,index)=> (
// //                 <div key={index}>
// //               <h1>{u.name}</h1>
// //                     <h3>{u.age}</h3>
// //                 </div>
// //             ))}
// //         </div>

// //         <div>
// //             <button onClick={()=> dispatch(updatedUser({id : 3 , age : 77}))}>update</button>
// //             <label >delete</label>
// //             <button onClick={() => dispatch(deleteUser(3))}>delete</button>
// //         </div>
// //         </>
// //     )
// // }

// // export default App;

// import { useEffect } from "react";
// import { useDispatch,useSelector } from "react-redux";
// import { fetchPosts } from "./redux/postSlice";

// function App(){
//     const dispatch =useDispatch()
//     const {error,loading,data}= useSelector((state)=> state.posts)

//     useEffect(()=>{
//         dispatch(fetchPosts());

//     },[dispatch]) 
//    return (
//         <div>
//             <h1>Posts</h1>
//             {loading && <p>loadingg</p>}
//             {error && <p>{error}</p>}

//             {!loading &&  !error && (
//                 <div> 
//                     {data.map((post)=>(
//                         <div key={post.id}>
//                             <h2>{post.title}</h2>
//                             <h3>{post.body}</h3> </div>
//                     ))}
//                 </div>
//             )}
//         </div>
//     );
// }

// export default App;

import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "./redux/postSlice";

// function App() {
//     const dispatch = useDispatch();

//     const { data, loading, error } = useSelector(
//         (state) => state.posts
//     );

//     const handleCreatePost = () => {
//         dispatch(
//             createPost({
//                 title: "Hello Redux",
//                 body: "I am learning Redux",
//                 userId: 1
//             })
//         );
//     };

//     return (
//         <div>
//             <button onClick={handleCreatePost}>
//                 Create Post
//             </button>

//             {loading && <p>Creating post...</p>}

//             {error && <p>{error}</p>}

//             {data && !loading && (
//                 <div>
//                     <h2>{data.title}</h2>
//                     <p>{data.body}</p>
//                 </div>
//             )}
//         </div>
//     );
// }

// export default App;


function App(){
    const {data,loading,error}=useSelector((state)=> state.posts)

    const dispatch =useDispatch()

    function handleshow(){
        dispatch(fetchPosts())

    }

    return (
        <div>
            <h1>Posts</h1>
            <button onClick={handleshow}>show</button>
            {error && <p>{error}</p>}
            {loading && <p>Loadingg....</p>}

            {!loading && !error && data.length > 0&& <div>
                {data.map((post)=>(
                    <div key={post.id}>
                        <h2>{post.title}</h2>
                        <h3>{post.body}</h3>
                    </div>
                ))}
                 </div>}
        </div>
    )
}

export default App;