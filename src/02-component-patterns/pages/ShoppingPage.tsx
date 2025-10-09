import { ProductButtons, ProductCard, ProductImage, ProductTitle } from "../components";
import '../styles/custom-styles.css'
import { useCart } from "../hooks/useCart";
import { products } from "../data/products";

const productsArray = products

export default function ShoppingPage() {
  const { onProductCountChange, shoppingCart } = useCart()
  
  return (
    <section className="flex flex-col justify-center items-center" >
      <h1 className="text-4xl font-bold my-10">Shopping Page</h1>
      
      <div className="flex flex-row flex-wrap">
        { productsArray.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            className="bg-dark" 
            onChange={ onProductCountChange } 
            value={ shoppingCart[product.id]?.count  || 0 }
          >
            <ProductImage className="custom-image" />
            <ProductTitle className="text-white" />
            <ProductButtons className="container-buttons text-white " />
          </ProductCard>
        ))}
        </div>
        <div className="shopping-cart">
          { 
            Object.entries( shoppingCart ).map(([key, product])=>(
              <ProductCard 
                key={key}
                product={product} 
                className="bg-dark"
                style={{width: '150px'}}
                onChange={ onProductCountChange }
                value={product.count}
              >
                <ProductImage className="custom-image" />
                <ProductTitle className="text-white" />
                <ProductButtons className="container-buttons text-white " />
              </ProductCard>
            ))
          }
        </div>
    </section>
  )
}
