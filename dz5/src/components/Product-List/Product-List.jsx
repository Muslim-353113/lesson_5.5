import { useProductsQuery } from '../../model/products/use-products-query'
import { ProductCard } from '../ProductCard/Product-Card.jsx'

export function ProductList() {
  const { products, isLoading, isError, error } = useProductsQuery()

  if (isLoading) return <p>Загрузка товаров…</p>
  if (isError) return <p>Ошибка: {error?.message}</p>
  if (products.length === 0) return <p>Товары не найдены</p>

  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard
          key={p._id}
          name={p.name}
          description={p.description}
          image={p.image}
        />
      ))}
    </div>
  )
}