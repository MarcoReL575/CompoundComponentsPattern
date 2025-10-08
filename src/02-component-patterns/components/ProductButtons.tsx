import { useContext } from 'react'
import styles from '../styles/styles.module.css'
import { ProductContext } from './ProductCard'

export interface ProductButtonsProps {
    className?: string
    style?: React.CSSProperties
}

export const ProductButtons = ({className, style}: ProductButtonsProps)=> {
    const { counter, increaseBy, decreaseBy } = useContext(ProductContext)

   return(
        <div 
            className={ `${styles.buttonsContainer} ${className} ` } 
            style={style}
        >
            <button 
                className={styles.buttonMinus} 
                onClick={()=> decreaseBy(1)}
            > - </button>
            <div className={styles.countLabel}
            > {counter} </div>
            <button 
                className={styles.buttonAdd} 
                onClick={()=> increaseBy(1)}
            > + </button>
        </div>
    )
}