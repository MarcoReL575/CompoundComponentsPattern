import styles from '../styles/styles.module.css'
import useShopping from '../hooks/useShopping'
import { createContext, type ReactElement } from 'react'
import type { Product, ProductContextProps } from '../interfaces/interfaces'

export const ProductContext = createContext({} as ProductContextProps) 
const { Provider } = ProductContext

export interface ProductCardProps {
  product: Product
  children?: ReactElement | ReactElement[]
  className?: string
  style?: React.CSSProperties
}

export function ProductCard({children, product, className, style}: ProductCardProps) {
  const { counter, increaseBy, decreaseBy } = useShopping()

  return (
    <Provider value={{
      counter,
      product,
      increaseBy,
      decreaseBy
    }}>
      <div className={ `${styles.productCard} ${className} `} style={style}> 
        {children}
      </div>
    </Provider>
  )
}