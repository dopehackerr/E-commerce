import { useEffect, useState } from 'react'


export default function useProducts() {
const [products, setProducts] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


useEffect(() => {
let cancelled = false
async function fetchProducts() {
setLoading(true)
setError(null)
try {
const res = await fetch('https://dummyjson.com/products')
if (!res.ok) throw new Error('Network error')
const json = await res.json()
if (!cancelled) setProducts(json.products || [])
} catch (err) {
if (!cancelled) setError(err.message)
} finally {
if (!cancelled) setLoading(false)
}
}


fetchProducts()
return () => { cancelled = true }
}, [])


return { products, loading, error }
}