import React from 'react'
import AboutCard from './cards/AboutCard'
import { NavLink } from 'react-router-dom'

export default function About() {
  return (
    <div className='flex flex-col items-center gap-8 md:h-screen lg:h-full  '>
      <AboutCard />
      <div className=' p-4 flex flex-col gap-4 max-w-[1000px] lg:text-[17px]'>
        <p><span className='font-bold text-lg'>Hi</span>, I’m Karan Rawat, a passionate Full Stack Developer dedicated to building modern, responsive, and scalable web applications. I enjoy turning ideas into real-world digital solutions that are not only functional but also visually appealing.</p>

        <p>With expertise in frontend technologies like <span className='font-bold '> HTML, CSS, JavaScript, React, and Tailwind CSS, </span> combined with backend skills in <span className='font-bold '> Node.js, Express.js, and MongoDB </span>, I can handle projects from concept to deployment. I also work with tools like Git and REST APIs to ensure efficient collaboration and smooth workflows.
        </p>

        <p>I believe in writing clean, maintainable code, focusing on performance, security, and user experience. Whether it’s designing a sleek UI or developing robust backend logic, I aim to create solutions that leave an impact.</p>

        <p>Beyond coding, I love exploring new technologies, learning continuously, and enhancing my problem-solving skills.
        </p>

        <p>I’m currently open to new opportunities and collaborations. Let’s connect and build something amazing together!
        </p>

        <p>👉 To know more about my skills in detail,  <NavLink to='/skills' className=' text-blue-500'> click here</NavLink></p>
      </div>
    </div>
  )
}
