import React from 'react'
import Navbar from './components/Navbar'
import { useSelector } from 'react-redux'
import { Outlet } from 'react-router-dom';
import Footer from './components/Footer';

export default function App() {

  const darkMode = useSelector(state => state.theme.darkMode);

  return (
    <div style={{ fontFamily: "poppins" }} className={` ${darkMode ? "dark" : ""} bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col items-center transition-colors duration-300 ease-in-out`} >
      <div className=' w-full  max-w-[1600px] t '>
        <Navbar />
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
