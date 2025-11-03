import React from 'react'
import { FaCode, FaDatabase, FaTools, FaServer } from 'react-icons/fa'
import SkillCard from './cards/SkillCard';

export default function Skills() {

  const allSkills = [
    {
      icon: FaCode,
      title: "Frontend Skills",
      skills: [
        "HTML5",
        "CSS3 / Tailwind CSS / Bootstrap",
        "JavaScript (ES6+)",
        "React.js / Next.js"
      ]
    },
    {
      icon: FaServer,
      title: "Backend Skills",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Authentication (JWT, OAuth)"
      ]
    },
    {
      icon: FaTools,
      title: "Tools & Platforms",
      skills: [
        "Git / GitHub",
        "VS Code",
        "Postman",
        "Deployment: Vercel, Netlify, Render"
      ]
    },
    {
      icon: FaDatabase,
      title: "Database",
      skills: [
        "MongoDB",
      ]
    },

  ];

  return (
    <div className=' flex flex-col items-center gap-8'>
      <h1 className=' font-bold text-6xl bg-gradient-to-tr from-red-500 via-purple-600 to-yellow-500 bg-clip-text text-transparent '>Skills</h1>

      <div className='flex flex-wrap justify-center max-w-[1000px]'>
        {
          allSkills.map(skill => (
            <div
              key={skill.title}
              className='p-6 md:mb-6 w-[400px] md:w-[400px] '>
              <SkillCard
                icon={skill.icon}
                title={skill.title}
                skills={skill.skills} />
            </div>
          ))
        }
      </div>

    </div>
  )
}
