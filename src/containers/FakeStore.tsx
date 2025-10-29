import React, {useContext} from "react";
import Refetch from "../components/Refetch/Refetch";
import Product from "../components/Product/Product";
import UseProduct from "../hooks/UseProduct"
import InputF from "../components/InputFailed/InputF";
import {FakeStoreContext} from "../Contexts/FakeStoreContexts";
import "./FakeStoreStyle.css"

export interface ProductOb{
    id: number;
    title: string;
    image: string;
    price: number;
    category: string;
}


const FakeStore=()=>{

    const {ProductsQuery} = UseProduct();

    const { data: productsFromApi=[], isLoading, isError, refetch } = ProductsQuery;

    const {
        title,
        titleHandler,
        price,
        image,
        priceHandler,
        category,
        categoryHandler,
        imageHandler,
        handleAddProduct,
        localProducts
    }=useContext(FakeStoreContext)!;

    const products=[...productsFromApi,...localProducts];
    if(isLoading){
        return <div>Loading...</div>;
    }

    if(isError){
        return <div>
            <h2>Error!</h2>
        </div>;
    }
    return (
        <div className="FakeStore">
          <h1>Fake Store Products</h1>
            <Refetch
            onClick={refetch}
            label={"🔄 Refetch"}
            />

            <div className="fake-store-product-container">
                {products?.map((product:ProductOb)=>
                   <Product key={product.id} product={product}/>
                )}
            </div>

            <div className={"add-product-container"}>
                <h3>Add New Product</h3>

                <InputF type={"text"} className={"inp"} onChange={titleHandler} value={title} label="Title" />

                <div className="inp-c">
                     <InputF type={"text"} value={price} onChange={priceHandler} className={"inp"} label="Price" />

                     <InputF type={"text"} value={category} onChange={categoryHandler} className={"inp"} label="Category" />
                </div>
                <InputF type={"text"} value={image} onChange={imageHandler} className={"inp"} label="Image" />

                <Refetch onClick={handleAddProduct} label={"Add New Product"}/>
            </div>
        </div>
    )
}

export default FakeStore;