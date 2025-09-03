import React from 'react'
import useProducts from '../hooks/useProducts'
import ProductItem from './ProductItem'
import { useSelector } from 'react-redux'


export default function ProductList() {
const { products, loading, error } = useProducts()
const search = useSelector(s => s.ui.search.toLowerCase())


const filtered = products.filter(p => p.title.toLowerCase().includes(search) || p.description.toLowerCase().includes(search))


if (loading) return <div>Loading products…</div>
if (error) return <div className="text-red-600">Error: {error}</div>


return (
<div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
{filtered.map(product => (
<ProductItem key={product.id} product={product} />
))}
</div>
)
}