import {ChangeEvent, createContext, Dispatch, ReactNode, SetStateAction, useState} from "react";
import UseProduct from "../hooks/UseProduct"
import {ProductOb} from "../containers/FakeStore";

export interface FakeStoreContextType{
    title:string;
    setTitle:Dispatch<SetStateAction<string>>;
    price:string;
    setPrice:Dispatch<SetStateAction<string>>;
    image:string;
    setImage:Dispatch<SetStateAction<string>>;
    category:string;
    setCategory:Dispatch<SetStateAction<string>>;
    titleHandler:(e:ChangeEvent<HTMLInputElement>)=>void;
    categoryHandler:(e:ChangeEvent<HTMLInputElement>)=>void;
    priceHandler:(e:ChangeEvent<HTMLInputElement>)=>void;
    imageHandler:(e:ChangeEvent<HTMLInputElement>)=>void;
    handleAddProduct:()=>void;
    localProducts:ProductOb[];
}

export const FakeStoreContext=createContext<FakeStoreContextType|null>(null);

export const FakeStoreContextProvider=({children}:{children:ReactNode}) => {
    const {mutation} = UseProduct();
    const [title, setTitle] =useState<string>('');
    const [price, setPrice] =useState<string>('');
    const [image, setImage] =useState<string>('');
    const [category, setCategory] =useState<string>('');
    const [localProducts, setLocalProducts] = useState<ProductOb[]>([]);

    const titleHandler=(e:ChangeEvent<HTMLInputElement>)=>{
       setTitle(e.target.value);
    }

    const categoryHandler=(e:ChangeEvent<HTMLInputElement>)=>{
        setCategory(e.target.value);
    }

    const priceHandler=(e:ChangeEvent<HTMLInputElement>)=>{

        const {value} = e.target;

        if (/^\d*$/.test(value)) {
            setPrice(value);
        }
    }

    const imageHandler=(e:ChangeEvent<HTMLInputElement>)=>{
        setImage(e.target.value);
    }

    const handleAddProduct=()=>{
        const newProduct:ProductOb = {
            id:Date.now(),
            title:title,
            price:Number(price),
            category:category,
            image:image,
        }
        mutation.mutate(newProduct,{
            onSuccess:()=>{
                setLocalProducts(prev=>[...prev,newProduct]);
            }
        });
        setCategory("");
        setTitle("");
        setPrice("");
        setImage("");
    }
    return <FakeStoreContext.Provider value={{
        title,
        price,
        setCategory,
        setImage,
        setPrice,
        setTitle,
        priceHandler,
        category,
        categoryHandler,
        image,
        imageHandler,
        titleHandler,
        handleAddProduct,
        localProducts,
    }}>
        {children}
    </FakeStoreContext.Provider>;
}