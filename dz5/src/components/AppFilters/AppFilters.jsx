import { Select, Input, InputNumber, Space } from 'antd'
import { useCategoriesQuery } from '../../model/categories/use-category-query'
import { useAppSearchParams } from '../../hooks/use-app-search-params'

export function AppFilters() {
  const { categories = [] } = useCategoriesQuery()
  const { get, set } = useAppSearchParams()

  const category = get('category') ?? 'all'
  const search = get('search') ?? ''
  const minPrice = get('minPrice') !== null ? Number(get('minPrice')) : null
  const maxPrice = get('maxPrice') !== null ? Number(get('maxPrice')) : null

  const categoryOptions = [
    { value: 'all', label: 'Все категории' },
    ...categories.map((item) => ({
      value: item._id,
      label: item.name,
    })),
  ]

  return (
    <Space wrap size="middle">
      <Input.Search
        placeholder="Поиск по названию..."
        allowClear
        value={search}
        onChange={(e) => set({ search: e.target.value })}
        style={{ width: 240 }}
      />

      <Select
        value={category}
        style={{ width: 180 }}
        onChange={(value) =>
          set({ category: value === 'all' ? null : value })
        }
        options={categoryOptions}
      />

      <InputNumber
        placeholder="Цена от"
        min={0}
        value={minPrice}
        onChange={(value) => set({ minPrice: value })}
        style={{ width: 130 }}
      />

      <InputNumber
        placeholder="Цена до"
        min={0}
        value={maxPrice}
        onChange={(value) => set({ maxPrice: value })}
        style={{ width: 130 }}
      />
    </Space>
  )
}