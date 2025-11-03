import { AiOutlineMail } from 'react-icons/ai';
import { MdOutlineCall } from 'react-icons/md';
import { MdOutlineLocationOn } from 'react-icons/md';
import { FaLinkedinIn } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa';
import { FaFacebookF } from 'react-icons/fa';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    })
  };

  return (
    <div className=' flex justify-center pb-[80px]' >
      <div className=' max-w-[1000px] flex flex-col lg:flex-row '>
        <div className='p-4 flex flex-col gap-6'>
          <h1 className=' font-bold text-4xl bg-gradient-to-tr from-red-500 via-purple-600 to-yellow-500 bg-clip-text text-transparent '>Contact</h1>

          <p>Have a project in mind or just want to say hi? Let's connect!</p>

          <div className='flex flex-col gap-2'>
            <h2 className=' text-xl font-bold text-blue-500'>Contact Information</h2>
            <div className=' flex items-center gap-2 text-sm'>
              <AiOutlineMail />
              karansaurabhsingh@gmail.com
            </div>
            <div className=' flex items-center gap-2 text-sm'>
              <MdOutlineCall />
              +91-9870906375
            </div>
            <div className=' flex items-center gap-2 text-sm'>
              <MdOutlineLocationOn />
              Haldwani, India
            </div>
          </div>

          <div className='flex gap-4 items-center'>
            <h2 className=' text-xl font-bold text-blue-500'>Social</h2>
            <div className='flex gap-6'>
              <a href='#'><FaLinkedinIn /></a>
              <a href='#'><FaGithub /></a>
              <a href='#'><FaFacebookF /></a>
            </div>
          </div>

        </div>


        <div className='p-4 flex flex-col gap-4 md:max-w-[600px] lg:w-[700px]'>
          <h2 className=' text-xl font-bold text-blue-500'>Contact form</h2>
          <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
            <div>
              <input
                type="text"
                id="name"
                name="name"
                placeholder='Name'
                className=' border border-[var(-color-border)] w-full h-12 p-4 rounded-md outline-0 placeholder:text-[var(--color-placeholder)]'
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <input
                type="email"
                id="email"
                name="email"
                placeholder='Email'
                className=' border border-[var(-color-border)] w-full h-12 p-4 rounded-md outline-0 placeholder:text-[var(--color-placeholder)]'
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder='Subject'
                className=' border border-[var(-color-border)] w-full h-12 p-4 rounded-md outline-0 placeholder:text-[var(--color-placeholder)]'
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <textarea
                id="message"
                name="message"
                placeholder='Message'
                className=' border border-[var(-color-border)] w-full h-[100px] p-4 rounded-md outline-0 resize-none placeholder:text-[var(--color-placeholder)]'
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className='bg-[var(--color-primary)] p-2 rounded-xl text-white'>Send</button>
          </form>
        </div>
      </div>
    </div>
  )
}
