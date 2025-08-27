import { Outlet } from 'react-router-dom'
import AdminNavigation from '../components/common/AdminNavigation'

const UserLayout = () => {
  return (
    <div className='w-full 2xl:max-w-[1440px] 2xl:px-0 px-6 max-w-[1240px] h-screen flex flex-row justify-center items-center gap-4 py-4'>
        <div className='w-1/8 h-full flex flex-col justify-start items-center gap-4'>
          <AdminNavigation/>
        </div>
        <div className='w-7/8 h-full grow flex justify-center items-center overflow-y-auto'>
          <Outlet/>
        </div>
    </div>
  )
}

export default UserLayout