import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Contact from './components/Contact.jsx'
import Skills from './components/Skills.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Home from './components/Home.jsx'
import { Provider } from 'react-redux'
import { store } from './Redux/store.js'


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/skills", element: <Skills /> },
      { path: "/services", element: <Services /> },
      { path: "/contact", element: <Contact /> },
    ]
  }
])

createRoot(document.getElementById('root')).render(

  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>

)
