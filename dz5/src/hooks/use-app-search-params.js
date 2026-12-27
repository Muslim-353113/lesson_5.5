import { useSearchParams } from 'react-router-dom'

export function useAppSearchParams() {
  const [params, setParams] = useSearchParams()

  const get = (key) => params.get(key)

  const getAll = () => Object.fromEntries(params.entries())

  const set = (updates) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)

        Object.entries(updates).forEach(([key, value]) => {
          if (value === null || value === undefined || value === '') {
            next.delete(key)
          } else {
            next.set(key, String(value))
          }
        })

        return next
      },
      { replace: true },
    )
  }

  const remove = (keys) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        const list = Array.isArray(keys) ? keys : [keys]
        list.forEach((k) => next.delete(k))
        return next
      },
      { replace: true },
    )
  }

  const reset = () => setParams({}, { replace: true })

  return { get, getAll, set, remove, reset }
}