import { iconConfig } from '../../config/icons'
import { appConfig } from '../../config/appConfig'
import { menuData } from '../../config/menuData'
import { useLocation, useNavigate } from 'react-router-dom'

const UserNavigation = () => {

    const { pathname } = useLocation()
    const navigate = useNavigate()

    const handleNavigation = (path: string): void => {
        if (pathname !== path) {
            navigate(path)
        }
    }

    // console.log(pathname.split('/')[2])

    return (
        <div className='w-full h-[60px] flex justify-start items-center gap-4'>
            <div className='w-auto h-[60px] bg-background2 rounded-[16px] border-1 border-stroke flex items-center justify-center flex-row gap-2 py-3 px-4 select-none'>
                <img src={iconConfig.logo} alt="logo" className='w-[30px] h-[30px]' />
                <h1 className='text-white text-[16px] font-semibold'>
                    {appConfig.appName}
                </h1>
            </div>
            <div className='grow h-[60px] bg-background2 rounded-[16px] border-1 border-stroke flex items-center justify-start flex-row gap-1 py-2 px-2'>
                {
                    menuData.userMenu.map((item, index) => {
                        return(
                            <div 
                                key={index}
                                className={`
                                    w-auto h-full flex flex-row justify-center items-center gap-2 px-4 py-3 rounded-[12px] hover:cursor-pointer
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
        </div>
    )
}

export default UserNavigation