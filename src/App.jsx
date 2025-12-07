import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import Layout from './Components/Layout/Layout.jsx'
import Home from './Components/Home/Home.jsx' 
import About from './Components/About/About.jsx'
import Contact from './Components/Contact/Contact.jsx'
import Portfolio from './Components/Portfolio/Portfolio.jsx'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { 
          path: '/', 
          element: <Home />
        },
        {
          path :'/about',
          element:<About/>
        },
        {
          path:'/portfolio',
          element : <Portfolio/>
        },
        {
          path :'/contact',
          element:<Contact/>
        }

      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App