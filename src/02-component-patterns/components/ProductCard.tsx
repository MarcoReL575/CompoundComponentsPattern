import styles from '../styles/styles.module.css'
import useShopping from '../hooks/useShopping'
import { createContext } from 'react'
import type { ProductCardProps, ProductContextProps } from '../interfaces/interfaces'

export const ProductContext = createContext({} as ProductContextProps) 
const { Provider } = ProductContext

export function ProductCard({children, product}: ProductCardProps) {
    const { counter, increaseBy, decreaseBy } = useShopping()

  return (
    <Provider value={{
        counter,
        product,
        increaseBy,
        decreaseBy
    }}>
        <div className={ styles.productCard }> 
            {children}
        </div>
    </Provider>
  )
}