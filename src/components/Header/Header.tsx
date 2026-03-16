
import { NotificationsOutlined,Person } from '@mui/icons-material';
import { useStore } from '../../store/user.Store';


const Header = () => {
    // const {role,name}=useAuth();
    const userDetails=useStore();
   
  return (
    <>
    
        <div className='flex justify-between h-18.5 items-center border-b border-[#E4E4E4] w-full'>
            <div className='w-92.5 h-11 pl-8 rounded-lg'>
                <input type="text"  className='border border-stone-300 text-stone-600 focus:outline-none h-full w-full rounded-lg p-4 ' placeholder='Search' /></div>
                    <div className='flex gap-3 pr-14 '> 
                        <div className='flex justify-center items-center bg-[#F2F4F7] p-1 rounded-xl h-11 w-11 mt-1'><NotificationsOutlined sx={{color:'gray'}}/></div>
                    <div className='flex gap-2'>
                        <div className='flex justify-center items-center  bg-[#F2F4F7] p-1 rounded-full h-11 w-11 mt-1'>
                            <Person height={24} width={24} sx={{color:'#708090'}}/>
                           
                        </div>
                        <div className=''>
                            <div className='text-xl font-medium capitalize '>{userDetails?.user?.username}</div>
                            <div className='text-gray-600 capitalize'>{userDetails?.user?.role}</div>
                        </div>
                    </div>
                    </div>
        </div>
    </>
  )
}

export default Header