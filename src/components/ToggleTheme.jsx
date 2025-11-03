import { useDispatch, useSelector } from "react-redux"
import { toggleTheme } from "../Redux/features/themeSlice";

export default function () {

  const darkMode = useSelector(state => state.theme.darkMode);
  const dispatch = useDispatch();

  return (
    <div
      className={`bg-[#d8d9e2] w-12 h-6 rounded-2xl shadow-[inset_0_2px_8px_rgba(0,0,0,0.3)] flex items-center ${darkMode ? "justify-end" : "justify-start"} cursor-pointer`}
      onClick={() => dispatch(toggleTheme())}>
      <div className='w-6 h-6 bg-[#6d7cd8] rounded-full' />
    </div>
  )
}
