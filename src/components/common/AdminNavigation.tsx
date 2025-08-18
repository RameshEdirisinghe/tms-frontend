import { iconConfig } from '../../config/icons'
import { appConfig } from '../../config/appConfig'
import { menuData } from '../../config/menuData'
import { useLocation, useNavigate } from 'react-router-dom'
import { Avatar } from "@heroui/react"

const AdminNavigation = () => {

    const { pathname } = useLocation()
    const navigate = useNavigate()

    const handleNavigation = (path: string): void => {
        if (pathname !== path) {
            navigate(path)
        }
    }

    console.log(pathname.split('/')[2])

    return (
        <div className='w-full h-full flex flex-col justify-start items-center gap-4'>
            <div className='w-full h-[60px] bg-background2 rounded-[16px] border-1 border-stroke flex items-center justify-center flex-row gap-2 py-3 px-4 select-none'>
                <img src={iconConfig.logo} alt="logo" className='w-[30px] h-[30px]' />
                <h1 className='text-white text-[16px] font-semibold'>
                    {appConfig.appName}
                </h1>
            </div>
            <div className='w-full grow bg-background2 rounded-[16px] border-1 border-stroke flex items-start justify-between flex-col gap-1 py-2 px-2'>
                {/* Nav menu items */}
                <div className='w-full flex items-start justify-start flex-col gap-1'>
                    {
                        menuData.adminMenu.map((item, index) => {
                            return(
                                <div 
                                    key={index}
                                    className={`
                                        w-full h-auto flex flex-row justify-start items-center gap-2 px-4 py-3 rounded-[12px] hover:cursor-pointer
                                        ${ pathname === item.path || pathname.split('/')[2]?.includes(item.path.split('/')[2]) 
                                            ? 'bg-primary text-white' 
                                            : ' text-gray2 hover:bg-background3'
                                        }
                                    `}
                                    onClick={() => handleNavigation(item.path)}
                                >
                                    {item.icon}
                                    <p className='text-[14px] font-medium select-none text-center'>
                                        {item.name} 
                                    </p>
                                </div>
                            )
                        })
                    }
                </div>
                {/* User Card */}
                <div className='w-full h-[90px] flex flex-col justify-center items-center bg-background3 rounded-[12px] pt-4 relative'>
                    <Avatar 
                        color="danger" 
                        size='lg'
                        src="https://i.pravatar.cc/150?u=a04258114e29026708c" 
                        className='absolute -top-6 border-4 border-background2'
                    />
                    <p className='text-[16px] text-white font-semibold select-none text-center'>
                        Jack Sparrow
                    </p>
                    <p className='text-[12px] text-gray2 font-medium select-none text-center'>
                        Super Admin
                    </p>
                </div>
            </div>
        </div>
    )
}

export default AdminNavigation