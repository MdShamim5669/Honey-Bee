// Cart state: add / remove / update qty, persisted in localStorage.
import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'

const CartContext = createContext(null)
const KEY = 'honeylab-cart-v1'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
  })
  const [open, setOpen] = useState(false)
  const [bump, setBump] = useState(0) // increments to trigger badge bounce

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(items)) }, [items])

  const add = useCallback((product, size, price) => {
    const key = `${product.id}-${size}`
    setItems((list) => {
      const found = list.find((i) => i.key === key)
      if (found) return list.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
      return [...list, { key, id: product.id, name: product.name, size, price, qty: 1, honey: product.honey, lid: product.lid }]
    })
    setBump((b) => b + 1)
  }, [])
  const setQty = useCallback((key, qty) =>
    setItems((list) => (qty <= 0 ? list.filter((i) => i.key !== key) : list.map((i) => (i.key === key ? { ...i, qty } : i)))), [])
  const clear = useCallback(() => setItems([]), [])
  const remove = useCallback((key) => setItems((list) => list.filter((i) => i.key !== key)), [])

  const value = useMemo(() => {
    const count = items.reduce((s, i) => s + i.qty, 0)
    const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0)
    return { items, count, subtotal, add, setQty, remove, clear, open, setOpen, bump }
  }, [items, add, setQty, remove, clear, open, bump])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
