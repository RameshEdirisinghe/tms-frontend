import { Outlet } from 'react-router-dom'
import UserNavigation from '../components/common/UserNavigation'
import ProfileCard from '../components/common/ProfileCard'
import ChatBox from '../components/common/ChatBox'

const UserLayout = () => {
  return (
    <div className='w-full max-w-[1440px] h-screen flex flex-row justify-center items-center gap-4 py-4'>
        <div className='w-1/4 h-full flex flex-col justify-start items-center gap-4'>
            <ProfileCard/>
            <ChatBox/>
        </div>
        <div className='w-3/4 h-full flex flex-col justify-center items-start gap-4'>
            <UserNavigation/>
            <div className='w-full grow flex justify-center items-center overflow-y-auto'>
                <Outlet/>
            </div>
        </div>
    </div>
  )
}

export default UserLayout