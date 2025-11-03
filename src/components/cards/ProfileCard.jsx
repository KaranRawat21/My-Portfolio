import profile from "../../assets/images/profile.jpg";
import { FaLinkedinIn } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa';
import { FaFacebookF } from 'react-icons/fa';

export default function () {
  return (
    //  profile image and social media links 
    <div className="flex flex-col items-center gap-2 ">

      {/* profile */}
      <div className=" p-1 bg-gradient-to-tr from-green-500 via-yellow-600 to-purple-500  rounded-full shadow-2xl">
        <img
          src={profile}
          className=" w-[200px] md:w-[300px] rounded-full transform transition-transform duration-300 hover:scale-105 " />
      </div>

      {/* social media links */}
      <div className="flex gap-6 text-xl p-4">
        <a href='#'><FaLinkedinIn /></a>
        <a href='#'><FaGithub /></a>
        <a href='#'><FaFacebookF /></a>
      </div>

    </div>
  )
}
