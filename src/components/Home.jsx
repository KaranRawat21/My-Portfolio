import ProfileCard from './cards/ProfileCard'
import Skill from './Skill'
import ProjectCard from './cards/ProjectCard'
import project1 from "../assets/images/project1.png";
import project2 from "../assets/images/project2.png";
import project3 from "../assets/images/project3.png";
import { NavLink } from 'react-router-dom';

export default function Home() {
  return (
    <div className='md:mx-20'>

      {/* profile and intro */}
      <div className=' flex flex-col md:flex-row md:justify-between md:items-center '>

        <div className='md:order-2'>
          <ProfileCard />
        </div>

        <div className='  p-4 flex flex-col items-center md:items-start gap-2 md:max-w-[500px]'>
          <h1 className=' font-medium flex flex-col items-center md:items-start gap-2 text-2xl md:text-4xl bg-gradient-to-tr from-red-500 via-purple-600 to-yellow-500 bg-clip-text text-transparent '><span className=' text-4xl md:text-6xl font-bold bg-gradient-to-tr from-purple-500 via-purple-600 to-red-500 bg-clip-text text-transparent'>Hello,</span>
            I'm Karan Rawat</h1>
          <p className='w-[300px] md:w-full text-center md:text-start text-sm md:text-[16px]'>I'm a we developer specializing in creating modern, responsive web applications.</p>
          <a
            href='/resume.pdf'
            download="resume.pdf"
            className=' mt-2 p-4 rounded-2xl font-medium bg-[var(--color-primary)]  text-white cursor-pointer transform transition-transform duration-300 hover:scale-105'>Download Resume</a>
        </div>
      </div>


      {/* about and skills */}
      <div className=' bg-[var(--color-card)] mt-4 flex flex-col lg:flex-row md:justify-between '>

        <div className='  p-4 flex flex-col md:items-start gap-4 md:max-w-[400px]'>
          <h1 className=' font-bold text-4xl bg-gradient-to-tr from-red-500 via-purple-600 to-yellow-500 bg-clip-text text-transparent '>About</h1>
          <p className='w-[300px] md:w-full  text-sm md:text-[14px]'>"I'm a web developer specializing in creating modern, responsive, and user-friendly web applications. I focus on building clean, efficient, and scalable solutions using the latest technologies to deliver seamless digital experiences."</p>
          <NavLink
            to="/about"
            className=' w-[120px] mt-2 p-4 rounded-2xl font-medium bg-[var(--color-primary)]  text-white cursor-pointer transform transition-transform duration-300 hover:scale-105'>Read More</NavLink>
        </div>

        <div className='p-4 mt-2 min-w-[300px] md:min-w-[400px] lg:w-[600px] flex flex-col gap-4 mb-4 md:w-full  '>
          <h1 className=' font-bold text-4xl bg-gradient-to-tr from-red-500 via-purple-600 to-yellow-500 bg-clip-text text-transparent '>Skills</h1>
          <Skill skill="HTML" percentage={80} />
          <Skill skill="Css" percentage={70} />
          <Skill skill="JavaScript" percentage={60} />
          <Skill skill="React" percentage={65} />
        </div>

      </div>


      {/* projects */}
      <div className=' mt-8 p-4'>
        <h1 className=' font-bold text-4xl bg-gradient-to-tr from-red-500 via-purple-600 to-yellow-500 bg-clip-text text-transparent '>Projects</h1>
        <div className='flex flex-col flex-wrap md:flex-row items-center gap-4 p-4'>
          <ProjectCard
            coverImg={project1}
            status="Under Development"
            projectName="Blog-App"
            projectLink="https://test-blog-lilac-mu.vercel.app/"
            sourceCode="https://github.com/KaranRawat21/test-Blog.git" />

          <ProjectCard
            coverImg={project2}
            status="Ready"
            projectName="ShoppyGlobe"
            projectLink="https://shoppy-globe-frontend-seven.vercel.app//"
            sourceCode="https://github.com/KaranRawat21/ShoppyGlobe-Frontend.git" />

          <ProjectCard
            coverImg={project3}
            status="Ready"
            projectName="Weather-App"
            projectLink="https://weather-app-eta-nine-88.vercel.app/"
            sourceCode="https://github.com/KaranRawat21/Weather_App.git" />

        </div>
      </div>


      {/* Contact */}
      <div className='my-4 flex flex-col items-center gap-3'>
        <h1 className=' font-medium flex flex-col items-center md:items-start gap-2 text-4xl lg:text-6xl bg-gradient-to-tr from-red-500 via-purple-600 to-yellow-500 bg-clip-text text-transparent '>Want to Connect?</h1>
        <p className='w-[300px] text-center  md:text-[16px] lg:text-[18px]'>Feel free to reach out if you'd like to collaborate.</p>
        <NavLink
          to="/contact"
          className=' mt-2 p-4 rounded-2xl font-medium bg-[var(--color-primary)]  text-white cursor-pointer transform transition-transform duration-300 hover:scale-105'>Go to Contact Page</NavLink>
      </div>


    </div>
  )
}
