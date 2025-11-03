import { FaLinkedinIn } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa';
import { FaFacebookF } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

export default function Footer() {
  return (
    <div className=' w-full bg-[#1e2731] text-gray-400 p-2  flex flex-col md:flex-row md:justify-center md:items-center gap-3 md:gap-12 pb-4 mt-6'>

      <div className=' flex flex-col text-sm md:items-center'>
        <h2 className=' text-[14px] text-white'>Quick Links</h2>
        <div className='flex gap-3'>
          <NavLink
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            to="/" >Home</NavLink>
          <NavLink
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            to="About" >About</NavLink>
          <NavLink
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            to="Services" >Services</NavLink>
        </div>
      </div>

      <div className='flex flex-col gap-2 md:items-center'>
        <h2 className=' text-[14px] text-white'>Social Media</h2>
        <div className='flex gap-3'>
          <a href='#' target='_blank' ><FaLinkedinIn /></a>
          <a href='#' target='_blank' ><FaGithub /></a>
          <a href='#' target='_blank' ><FaFacebookF /></a>
        </div>
      </div>

      <div className='flex flex-col md:flex-row md:items-center gap-2'>
        <p className='text-[14px]'>Feel free to reach</p>
        <NavLink
          to="/contact"
          className=' w-[100px] py-1 px-2 text-sm rounded-xl font-medium bg-[var(--color-primary)]  text-white cursor-pointer'>Contact Me</NavLink>
      </div>
    </div>
  )
}
