import profile from "../../assets/images/profile.jpg"


export default function () {
  return (
    <div
      style={{ boxShadow: "-13px 15px 8px 3px rgb(0 0 0 / 0.25)" }}
      className=" w-[300px] rounded-2xl shadow-2xl bg-[var(--color-card)] flex flex-col items-center gap-1 p-4">
      <img
        style={{ boxShadow: "-13px 15px 8px 3px rgb(0 0 0 / 0.25)" }}
        src={profile}
        className=" w-[200px] rounded-full shadow-2xl" />
      <h1 className="text-4xl font-bold mt-3 bg-gradient-to-tr from-purple-500 via-purple-600 to-red-500 bg-clip-text text-transparent">Karan Rawat</h1>
      <h2 className="bg-gradient-to-tr from-purple-500 via-purple-600 to-red-500 bg-clip-text text-transparent">Full Stack Developer</h2>
    </div>
  )
}
