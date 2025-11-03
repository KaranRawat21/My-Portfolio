import { TbPoint } from 'react-icons/tb';

export default function SkillCard({ icon: Icon, title, skills }) {
  return (
    <div>
      <div className=' flex flex-col md:flex-row gap-4 max-w-[400px]'>
        <div>
          <Icon className=' text-6xl text-blue-600' />
        </div>

        <div>
          <h1 className='text-2xl font-bold mb-2'>{title}</h1>
          <ul>

            {
              skills.map((skill, index) => (
                <li
                  key={index}
                  className='flex max-w-[300px] items-start gap-1'><TbPoint className='text-xl' />{skill}</li>
              ))
            }

          </ul>
        </div>
      </div>
    </div>
  )
}
