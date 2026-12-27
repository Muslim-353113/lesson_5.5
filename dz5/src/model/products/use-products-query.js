import { useQuery } from '@tanstack/react-query'
import { productService } from '../../service/product-service'
import { useAppSearchParams } from '../../hooks/use-app-search-params'

export function useProductsQuery() {
  const { get } = useAppSearchParams()

  const filters = {
    category: get('category'),
    search: get('search'),
    minPrice: get('minPrice') !== null ? Number(get('minPrice')) : null,
    maxPrice: get('maxPrice') !== null ? Number(get('maxPrice')) : null,
  }

  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: [productService.baseKey, filters],
    queryFn: () => productService.getAll(filters),
    staleTime: 1000 * 60 * 3,
  })

  return {
    products: data ?? [],
    isLoading,
    isFetching,
    isError,
    error,
  }
}