import { $mainApi } from '../api/http'

export const productService = {
  baseKey: 'products',

  async getAll(params = {}) {
    const query = new URLSearchParams()

    if (params.category && params.category !== 'all') {
      query.set('category', params.category)
    }
    if (params.search) {
      query.set('search', params.search)
    }
    if (params.minPrice !== null && params.minPrice !== undefined) {
      query.set('minPrice', params.minPrice)
    }
    if (params.maxPrice !== null && params.maxPrice !== undefined) {
      query.set('maxPrice', params.maxPrice)
    }

    const qs = query.toString()
    const url = qs ? `/products?${qs}` : '/products'

    const { data } = await $mainApi.get(url)
    return data?.data ?? data
  },

  async getById(id) {
    const { data } = await $mainApi.get(`/products/${id}`)
    return data?.data ?? data
  },
}