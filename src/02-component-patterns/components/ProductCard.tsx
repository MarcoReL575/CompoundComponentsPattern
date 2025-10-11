import styles from '../styles/styles.module.css'
import { createContext, type JSX } from 'react'
import type { InitialValues, onChangeArgs, Product, ProductCardHandlres, ProductContextProps } from '../interfaces/interfaces'
import { useShopping } from '../hooks/useShopping'

export const ProductContext = createContext({} as ProductContextProps) 
const { Provider } = ProductContext

export interface ProductCardProps {
  product: Product
  // children?: ReactElement | ReactElement[]
  children: (args: ProductCardHandlres) => JSX.Element
  className?: string
  style?: React.CSSProperties
  onChange?: (args: onChangeArgs)=> void
  value?: number
  initialValues: InitialValues
}

export function ProductCard({children, product, className, style, onChange, value, initialValues}: ProductCardProps) {
  const { counter, increaseBy, maxCount, isMaxCountReached, reset } = useShopping( { onChange, product, value, initialValues } )

  return (
    <Provider value={{
      counter,
      product,
      increaseBy,
      maxCount
    }}>
      <div className={ `${styles.productCard} ${className} `} style={style}> 
        {children({
          count: counter,
          isMaxCountReached,
          maxCount: initialValues.maxCount,
          product,
          increaseBy,
          reset
        })}
      </div>
    </Provider>
  )
}