import { FaExternalLinkAlt } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa';

export default function ({ coverImg, status, projectName, projectLink, sourceCode }) {
  return (
    <div className=' bg-[var(--color-Projectcard)] p-4 w-full lg:w-[400px] rounded-2xl flex flex-col gap-3 shadow-2xl  transform transition-transform duration-300 hover:scale-105  '>
      <img
        src={coverImg}
        className="rounded-xl shadow-2xl" />
      <p className=" w-fit bg-amber-400 text-black text-sm font-medium p-1 rounded shadow-2xl">{status}</p>
      <h2 className=" text-xl font-bold">{projectName}</h2>

      <div className="flex justify-between">
        <a
          href={projectLink}
          target="_blank"
          className="flex items-center gap-2 p-2 bg-gray-200 rounded-xl text-black shadow-2xl">Project Link <FaExternalLinkAlt /></a>
        <a
          href={sourceCode}
          target="_blank"
          className="flex items-center gap-2 p-2 bg-gray-900 rounded-xl text-white shadow-2xl"><FaGithub /> Source Code</a>
      </div>
    </div>
  )
}
