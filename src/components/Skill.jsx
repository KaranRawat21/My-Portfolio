
export default function ({ skill, percentage }) {
  return (
    <div>
      <div className='flex justify-between text-[17px]'>
        <h2>{skill}</h2>
        <p>{percentage}%</p>
      </div>

      <div className=' w-full h-[16px] rounded-2xl bg-[var(--color-border)]'>
        <div
          style={{ width: `${percentage}%` }}
          className='max-w-[100%] h-full rounded-2xl bg-[#5162b9]' />
      </div>
    </div>
  )
}
