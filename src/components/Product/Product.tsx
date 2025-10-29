import React, {FC} from "react"
import "./productStyle.css"

interface ProductProps {
    product:{
        id: number
        title: string
        price: number
        image: string
        category: string
    }
}
const Product:FC<ProductProps>=({product})=>{
    return (
        <div className="fake-store-product">
            <img className="product-image" src={product.image} alt="product img"/>
            <div className="product-title">{product.title}</div>
            <div className="product-category">{product.category}</div>
            <div className="product-price">{product.price}$</div>
        </div>
    )
}

export default Product;