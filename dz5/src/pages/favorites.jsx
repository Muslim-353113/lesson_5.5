import { useFavoriteQuery } from '../model/favorites/use-favorite-query.js'
import { ProductCard } from '../components/Product-Card/Product-Card.jsx'
import { useRemoveFavoriteMutation } from '../model/favorites/use-remove-favorite-mutation'

export function Favorites() {
  const { favorites, isLoading } = useFavoriteQuery()
  const removeFavorite = useRemoveFavoriteMutation()

  const handleToggleFavorite = (productId) => {
    removeFavorite.mutate(productId)
  }

  return (
    <>
      <h1>Favorites</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {favorites?.map((item) => (
          <ProductCard
            key={item._id || item.id}
            loading={isLoading}
            {...item}
            isFavorite={true} 
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>
    </>
  )
}