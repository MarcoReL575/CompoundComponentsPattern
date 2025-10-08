import type { JSX } from "react"
import type { ProductCardProps } from "../components/ProductCard"
import type { ProductTitleProps } from "../components/PRoductTitle"
import type { ProductImageProps } from "../components/ProductImage"
import type { ProductButtonsProps } from "../components/ProductButtons"

export interface Product {
    id: string
    title: string
    img?: string
}

export interface ProductContextProps {
    counter: number
    product: Product
    increaseBy: (value: number) => void
    decreaseBy: (value: number) => void
}

export interface ProductCardHOCProps {
   ({ children, product }: ProductCardProps): JSX.Element,
    Title: ({ title, className }: ProductTitleProps) => JSX.Element
    Image: ({ img, className }: ProductImageProps) => JSX.Element
    Buttons: ({ className }: ProductButtonsProps) => JSX.Element
}