import { useState } from "react"
import type { Product, ProductInCart } from "../interfaces/interfaces"

export const useCart = () => {
    const [shoppingCart, setChoppingCart] = useState<{ [key: string] : ProductInCart }>({})
    
      const onProductCountChange = ({count, product}: {count: number, product: Product})=> {
        console.log({count})
        setChoppingCart(prevShoppingCart => {
          if(count === 0) {
            const { [product.id]: toDelete, ...rest } = prevShoppingCart
            return rest
          }
    
          return {
            ...prevShoppingCart,
            [product.id]: { ...product, count }
          }
        })
      }
    return {
        shoppingCart,
        onProductCountChange,
    }
}