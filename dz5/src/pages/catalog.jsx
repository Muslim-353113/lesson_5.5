import { ProductCard } from "../components/Product-Card/Product-Card"
import { useProductsQuery } from "../model/products/use-products-query"

export function Catalog () {
    const { products, isLoading } = useProductsQuery
    return (
        <>
            <h1>Catalog</h1>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 20 }}>
                {products?.map((item) => (
                    <ProductCard loading={isLoading}{...item}/>
                ))}
            </div>
        </>
    )
}