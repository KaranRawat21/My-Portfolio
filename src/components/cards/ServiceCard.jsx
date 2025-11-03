import { FaLaptopCode } from 'react-icons/fa';

export default function ({ icon: Icon, title, content }) {
  return (
    <div className=' flex gap-4 max-w-[400px]'>
      <div>
        <Icon className=' text-6xl text-blue-600' />
      </div>

      <div>
        <h1 className='text-2xl font-bold mb-2'>{title}</h1>
        <p className=' text-sm'>{content}</p>
      </div>
    </div>
  )
}
