import { useEffect, useRef, useState } from "react"
import type { InitialValues, onChangeArgs, Product } from "../interfaces/interfaces"

interface useShoppingProps {
  product: Product
  onChange?: ( args: onChangeArgs ) => void
  initialValues: InitialValues
  value?: number
}

export const useShopping = ({ onChange, product, initialValues, value=0} : useShoppingProps ) => {
  const [counter, setCounter ] = useState<number>(initialValues?.count || value)
  const isMounted = useRef(false)

  const increaseBy = (value: number)=> {
    let newValue = Math.max( counter + value, 0 )
    if( initialValues?.maxCount ) {
      newValue = Math.min( newValue, initialValues.maxCount )
    }
    setCounter(newValue)
    onChange && onChange({ count: newValue, product })
  }

  
  useEffect(()=> {
    if(!isMounted.current) {
      return setCounter(value)
    };
    setCounter(initialValues.count | value)
  },[value])
  
  useEffect(()=> {
    isMounted.current = true
  }, [])

  const reset = ()=> {
    setCounter(initialValues?.count || value)
  }

  return {
    counter,
    increaseBy,
    isMaxCountReached: !!initialValues?.count && initialValues.maxCount === counter,
    maxCount: initialValues?.maxCount,
    reset
  }
}
