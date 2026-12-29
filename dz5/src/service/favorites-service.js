import { $authApi } from '../api/http.js'

export const favoritesService = {
  baseKey: 'favorites',

  async getAll() {
    const { data } = await $authApi.get('/favorites')
    return data
  },

  async addToFavorite(productId) {
    const { data } = await $authApi.post('/favorites/add', { productId })
    return data
  },

  async removeFromFavorite(productId) {
    const { data } = await $authApi.delete(`/favorites/${productId}`)
    return data
  },
}