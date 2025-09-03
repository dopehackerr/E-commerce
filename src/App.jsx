import React, { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header'


export default function App() {
return (
<div className="min-h-screen bg-gray-50 text-gray-900">
<Header />
<main className="container py-8">
<Suspense fallback={<div>Loading page...</div>}>
<Outlet />
</Suspense>
</main>
</div>
)
}