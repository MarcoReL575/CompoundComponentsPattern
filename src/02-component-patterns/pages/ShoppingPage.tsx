import { ProductButtons, ProductCard, ProductImage, ProductTitle } from "../components";
import '../styles/custom-styles.css'
import { products } from "../data/products";

const product = products[0]

export default function ShoppingPage() {  
  return (
    <section className="flex flex-col justify-center items-center" >
      <h1 className="text-4xl font-bold my-10">Shopping Page</h1>
  
      <div>
        <ProductCard 
          key={product.id} 
          product={product} 
          className="bg-dark" 
          initialValues={{
            count: 4,
            maxCount: 10
          }}
        >
          {
            ({ reset, increaseBy, isMaxCountReached, maxCount, count })=> ( 
              <section className=" space-y-2 flex flex-col justify-center items-center">
                <ProductImage className="custom-image" />
                <ProductTitle className="text-white" />
                <ProductButtons className="container-buttons text-white " />
                <div className="w-full space-x-4">
                  <button 
                    className="bg-white px-2 py-1 rounded "
                    onClick={()=> increaseBy(-2)}
                  >-2</button>
                  {
                    ( !isMaxCountReached && (
                      <button 
                        className="bg-white px-2 py-1 rounded "
                        onClick={()=> increaseBy(+2)}
                      >+2</button>
                    ) )
                  }
                </div>
                <div className=" space-x-4">
                  <button onClick={ reset } className="bg-white px-4 py-1 rounded">Reset</button>
                  <span className="border border-white rounded-lg py-1 px-2 bg-white">{count}</span>
                </div>
              </section>
            )
          }
        </ProductCard>
        </div>
    </section>
  )
}
