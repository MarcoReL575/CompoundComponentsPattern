import styles from '../styles/styles.module.css'
import { createContext, type ReactElement } from 'react'
import type { onChangeArgs, Product, ProductContextProps } from '../interfaces/interfaces'
import { useShopping } from '../hooks/useShopping'

export const ProductContext = createContext({} as ProductContextProps) 
const { Provider } = ProductContext

export interface ProductCardProps {
  product: Product
  children?: ReactElement | ReactElement[]
  className?: string
  style?: React.CSSProperties
  onChange?: (args: onChangeArgs)=> void
  value?: number
}

export function ProductCard({children, product, className, style, onChange, value}: ProductCardProps) {
  const { counter, increaseBy } = useShopping( { onChange, product, value } )

  return (
    <Provider value={{
      counter,
      product,
      increaseBy
    }}>
      <div className={ `${styles.productCard} ${className} `} style={style} > 
        {children}
      </div>
    </Provider>
  )
}