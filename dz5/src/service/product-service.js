import { $mainApi } from "../api/http";

export const productService = {
    baseKey: 'products',

    async getAll () {
        const{data} = await $mainApi.get('/products')
        return data
    },
    async getById(id){
        const {data} = await $mainApi.get('/product/${id}')
        return data
    }
}