import { ProductButtons, ProductCard, ProductImage, ProductTitle } from "../components";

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

        <ProductCard product={product} >
          <ProductCard.Image />
          <ProductCard.Title />
          <ProductCard.Buttons />
        </ProductCard>

        <ProductCard product={product2} >
          <ProductImage />
          <ProductTitle />
          <ProductButtons />
        </ProductCard>

        </div>
    </section>
  )
}
