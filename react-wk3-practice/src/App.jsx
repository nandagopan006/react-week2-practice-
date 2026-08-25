import { useSelector,useDispatch } from "react-redux";
import { useState } from "react";
import { increment,decrement,incrementByAmount,decrementByAmount } from "./redux/counterSlice";

function App(){

const count =useSelector((state)=> state.counter.count)
const dispatch=useDispatch()
const [amount,setAmount]=useState("")

function handleAmount(e){
  setAmount(e.target.value)
}

return (
  <>
  
  <h1>{count}</h1>
  <br />

  <button onClick={() => dispatch(increment())}>  +  </button>
  <br />
  <button onClick={()=> dispatch(decrement())}>  -   </button>

  <input type="number" value={amount} onChange={handleAmount}
  placeholder="enter the number" />

  <button onClick={()=> dispatch(incrementByAmount(Number(amount)))}> increase    </button>
  <br />
  <button onClick={()=> dispatch(decrementByAmount(Number(amount)))}> Decrese   </button>
  
  </>
  
)


}
export default App;