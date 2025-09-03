import React, { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'


const App = lazy(() => import('./App'))
const Home = lazy(() => import('./pages/Home'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const CartPage = lazy(() => import('./pages/CartPage'))
const Checkout = lazy(() => import('./pages/Checkout'))
const NotFound = lazy(() => import('./pages/NotFound'))


const router = createBrowserRouter([
{
path: '/',
element: <App />,
children: [
{ index: true, element: <Home /> },
{ path: 'product/:id', element: <ProductDetail /> },
{ path: 'cart', element: <CartPage /> },
{ path: 'checkout', element: <Checkout /> },
{ path: '*', element: <NotFound /> }
]
}
])


export default router