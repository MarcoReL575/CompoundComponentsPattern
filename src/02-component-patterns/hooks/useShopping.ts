import { useEffect, useState } from "react"
import type { InitialValues, onChangeArgs, Product } from "../interfaces/interfaces"

interface useShoppingProps {
  product: Product
  onChange?: ( args: onChangeArgs ) => void
  value?: number
  initialValues?:InitialValues
}

export const useShopping = ({ onChange, product, value=0} : useShoppingProps ) => {
  const [counter, setCounter ] = useState(value)

  const increaseBy = (value: number)=> {
    const newValue = Math.max( counter + value, 0 )
    setCounter(newValue)
    onChange && onChange({ count: newValue, product })
  }

  useEffect(()=> {
    setCounter(value)
  },[value])

  return {
    counter,
    increaseBy,
  }
}
