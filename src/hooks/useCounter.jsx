import { useState } from "react"

const useCounter = (initailvalue = 0) => {
    const [count, setCount] = useState(initailvalue)
    const incerament = ()=>{
        setCount((prev)=> prev+1)
    }
     const decrement = ()=>{
        setCount((prev)=> prev-1)
    }
    const reset = () => setCount(initailvalue)
  return {
    count,
    incerament,
    decrement,
    reset
  }
}

export default useCounter
