import { useQuery } from '@tanstack/react-query'
import { categoryService } from '../../service/category-service.js'

export function useCategoriesQuery() {
  const { data, isLoading } = useQuery({
    queryKey: [categoryService.baseKey],
    queryFn: categoryService.getAll,
  })

  return {
    categories: data,
    isLoading,
  }
}