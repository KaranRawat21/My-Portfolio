import { AiOutlineMenu } from 'react-icons/ai';
import logo from "../assets/images/icon.png"
import { NavLink } from 'react-router-dom';
import ToggleTheme from './ToggleTheme';
import { useEffect, useRef, useState } from 'react';


export default function Navbar() {

  const [optionsPopup, setOptionsPopup] = useState(false);
  const popupRef = useRef(null);

  //close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setOptionsPopup(false)
      }
    }

    if (optionsPopup) {
      document.addEventListener("mousedown", handleClickOutside)
    } else {
      document.removeEventListener("mousedown", handleClickOutside)
    }

  }, [optionsPopup])

  return (
    <div className=' relative h-[120px]'>

      <div className=' sticky top-0 w-full py-3 px-4 flex justify-between items-center '>
        <NavLink to='/'>
          <img
            src={logo}
            className='w-[40px]' />
        </NavLink>


        <div className=' flex gap-10'>

          {/* bigger screen options */}
          <div className=' hidden  md:flex gap-8 text-[17px] font-medium'>
            <NavLink
              to="/"
              className=" hover:text-[var(--color-accent)]">Home</NavLink>
            <NavLink
              to="/about"
              className=" hover:text-[var(--color-accent)]">About</NavLink>
            <NavLink
              to="/skills"
              className=" hover:text-[var(--color-accent)]">Skills</NavLink>
            <NavLink
              to="/services"
              className=" hover:text-[var(--color-accent)]">Services</NavLink>
            <NavLink
              to="/contact"
              className=" hover:text-[var(--color-accent)]">Contact</NavLink>
          </div>

          {/* toggle theme and small screen options */}
          <div className=' relative flex gap-4 items-center'>
            <ToggleTheme />
            <AiOutlineMenu
              onClick={() => setOptionsPopup(prev => !prev)}
              className=' md:hidden text-3xl' />

            <div
              ref={popupRef}
              className={` ${optionsPopup ? "flex" : "hidden"} absolute z-50 flex flex-col gap-4 top-10 right-1 p-3 rounded-xl shadow-2xl bg-[var(--color-card)] w-[200px] md:hidden `}>
              <NavLink
                onClick={() => setOptionsPopup(prev => !prev)}
                to="/">Home</NavLink>
              <NavLink
                onClick={() => setOptionsPopup(prev => !prev)}
                to="/about">About</NavLink>
              <NavLink
                onClick={() => setOptionsPopup(prev => !prev)}
                to="/skills">Skills</NavLink>
              <NavLink
                onClick={() => setOptionsPopup(prev => !prev)}
                to="/services">Services</NavLink>
              <NavLink
                onClick={() => setOptionsPopup(prev => !prev)}
                to="/contact">Contact</NavLink>
            </div>
          </div>

        </div>

      </div>

    </div >
  )
}
