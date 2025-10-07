import { useState } from "react"

export default function useShopping() {

    const [counter, setCounter ] = useState(0)

    const increaseBy = (value: number)=> {
        setCounter(prev => prev + value)
    }

    const decreaseBy = (value: number)=> {
        setCounter(prev => prev > 0 ? prev -value : prev)
    }

  return {
    counter,
    increaseBy,
    decreaseBy
  }
}
