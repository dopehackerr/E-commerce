import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice'


export default function ProductItem({ product }) {
const dispatch = useDispatch()


function handleAdd() {
const payload = {
id: product.id,
title: product.title,
price: product.price,
thumbnail: product.thumbnail
}
dispatch(addToCart(payload))
}


return (
<div className="bg-white rounded-lg shadow p-4 flex flex-col">
<Link to={`/product/${product.id}`} className="block mb-3">
<img loading="lazy" src={product.thumbnail} alt={product.title} className="w-full h-44 object-cover rounded" />
</Link>


<div className="flex-1">
<h3 className="font-semibold">{product.title}</h3>
<p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
</div>


<div className="mt-4 flex items-center justify-between">
<div className="text-lg font-bold">₹{product.price}</div>
<button onClick={handleAdd} className="px-3 py-1 rounded bg-accent text-white hover:opacity-90 transition">Add to cart</button>
</div>
</div>
)
}


ProductItem.propTypes = {
product: PropTypes.object.isRequired
}