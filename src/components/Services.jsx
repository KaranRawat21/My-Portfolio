import ServiceCard from './cards/ServiceCard'
import { FaLaptopCode } from 'react-icons/fa';
import { SiAffinitydesigner } from 'react-icons/si';
import { FaServer } from 'react-icons/fa';
import { BiPhotoAlbum } from 'react-icons/bi';
import { FaCloudUploadAlt } from 'react-icons/fa';
import { FaRocket } from 'react-icons/fa';

export default function () {

  const allServices = [
    {
      icon: SiAffinitydesigner,
      title: "Frontend Development",
      content: "Building modern, responsive, and user-friendly interfaces"
    },
    {
      icon: FaServer,
      title: "Backend Development",
      content: "Creating secure and scalable server-side applications"
    },
    {
      icon: FaLaptopCode,
      title: "Full Stack Solutions",
      content: "End-to-end web application development (frontend + backend)"
    },
    {
      icon: BiPhotoAlbum,
      title: "UI/UX Implementation",
      content: "Turning creative designs into working websites"
    },
    {
      icon: FaCloudUploadAlt,
      title: "Deployment & Maintenance",
      content: "Hosting apps on Vercel, Netlify, or Render"
    },
    {
      icon: FaRocket,
      title: "Additional Services",
      content: "Freelance collaboration, portfolio, or personal websites"
    }
  ];

  return (
    <div className=' flex flex-col items-center gap-8 md:h-screen'>
      <h1 className=' font-bold text-6xl bg-gradient-to-tr from-red-500 via-purple-600 to-yellow-500 bg-clip-text text-transparent '>Services</h1>

      <div className='flex flex-wrap justify-center max-w-[1000px]'>
        {
          allServices.map(service => (
            <div className='p-6 md:mb-4'>
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                content={service.content} />
            </div>
          ))
        }
      </div>

    </div>
  )
}
