import {useQuery} from '@tanstack/react-query'
import { productService } from '../../service/product-service'

export function useProductsQuery(){
    const {data, isLoading} = useQuery({
        queryKey: productService.baseKey,
        queryFn: productService.getAll
    })

    return{
        products: data?.data,
        pagination: data?.pagination,
        isLoading
    }
}