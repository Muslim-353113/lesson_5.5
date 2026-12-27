import { $mainApi } from '../api/http.js'

export const categoryService = {
    baseKey: 'categories',
    
    async getAll() {
        const {data} = await $mainApi.get('/categories')
        return data?.data
    }
}