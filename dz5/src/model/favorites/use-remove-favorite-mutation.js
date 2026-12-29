import { useMutation, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { favoritesService } from '../../service/favorites-service'
import { productService } from '../../service/product-service'

export function useRemoveFavoriteMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: favoritesService.removeFromFavorite,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [favoritesService.baseKey] })
      queryClient.invalidateQueries({ queryKey: [productService.baseKey] })
    },

    onError: (error) => {
      if (isAxiosError(error) && error.response?.status === 401) {
        alert('Пожалуйста, войдите в систему или зарегистрируйтесь')
        return
      }
      alert('Не удалось убрать из избранного')
    },
  })
}