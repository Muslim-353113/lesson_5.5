import { ProductCard } from '../components/Product-Card/Product-Card.jsx'
import { useProductsQuery } from '../model/products/use-products-query'

export function Catalog() {
  const { products, isLoading } = useProductsQuery()
  return (
    <>
      <h1>Catalog</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {products?.map((item) => (
          <ProductCard
            key={item._id || item.id}
            loading={isLoading}
            {...item}
          />
        ))}
      </div>
    </>
  )
}