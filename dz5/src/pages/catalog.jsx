import { ProductCard } from '../components/Product-Card/Product-Card.jsx'
import { useProductsQuery } from '../model/products/use-products-query'
import { useAddFavoriteMutation } from '../model/favorites/use-add-favorite-mutation'
import { useRemoveFavoriteMutation } from '../model/favorites/use-remove-favorite-mutation'

export function Catalog() {
  const { products, isLoading } = useProductsQuery()

  const addFavorite = useAddFavoriteMutation()
  const removeFavorite = useRemoveFavoriteMutation()

  const handleToggleFavorite = (productId, isFavorite) => {
    if (isFavorite) {
      removeFavorite.mutate(productId)
    } else {
      addFavorite.mutate(productId)
    }
  }

  return (
    <>
      <h1>Catalog</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {products?.map((item) => (
          <ProductCard
            key={item._id || item.id}
            loading={isLoading}
            {...item}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>
    </>
  )
}