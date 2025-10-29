import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {fetchProducts,addProduct} from "../api/ProductApi"
const UseProduct=()=> {

    const queryClient = useQueryClient();

    const ProductsQuery=useQuery({
        queryKey:["products"],
        queryFn:fetchProducts,
    });

    const mutation=useMutation({
        mutationFn:addProduct,
        onSuccess:async ()=>{
            await queryClient.invalidateQueries({
                queryKey:['products']
            });
        }
    });
    return (
        {ProductsQuery,mutation}
    );
}

export default UseProduct;