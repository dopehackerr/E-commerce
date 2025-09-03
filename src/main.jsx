import React, { Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import store from './store'
import './index.css'
import router from './router'


createRoot(document.getElementById('root')).render(
<React.StrictMode>
<Provider store={store}>
<Suspense fallback={<div className="p-8 text-center">Loading app...</div>}>
<RouterProvider router={router} />
</Suspense>
</Provider>
</React.StrictMode>
)