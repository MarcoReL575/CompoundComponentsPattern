import { ProductButtons, ProductCard, ProductImage, ProductTitle } from "../components";
import '../styles/custom-styles.css'

const product = {
  id: '1',
  title: 'Coffe Mug - Card',
  img: 'coffee-mug.png'
}
const product2 = {
  id: '2',
  title: 'Enchiladas',
  img: ''
}



export default function ShoppingPage() {
  return (
    <section className="flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold my-10">Shopping Page</h1>
      
      <div className="flex flex-row flex-wrap">
        <ProductCard product={product} className="bg-dark" >
          <ProductCard.Image className="custom-image" />
          <ProductCard.Title className="text-white" />
          <ProductCard.Buttons className="container-buttons text-white " />
        </ProductCard>

        <ProductCard product={product2} className="bg-dark">
          <ProductImage className="custom-image" />
          <ProductTitle className="text-white" />
          <ProductButtons className="container-buttons text-white " />
        </ProductCard>

        <ProductCard 
          product={product}
          style={{
            backgroundColor: 'rgb(255,255,255)'
          }}
        >
          <ProductImage />
          <ProductTitle />
          <ProductButtons />
        </ProductCard>

        </div>
    </section>
  )
}
