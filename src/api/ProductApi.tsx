import axios from "axios";
import {ProductOb} from "../containers/FakeStore";

export const fetchProducts=async ()=>{
    const {data}= await axios.get('https://fakestoreapi.com/products');
    return data;
}

export const addProduct=async (newProduct:ProductOb)=>{
    const {data}=await axios.post("https://fakestoreapi.com/products",newProduct);
    return data;
}