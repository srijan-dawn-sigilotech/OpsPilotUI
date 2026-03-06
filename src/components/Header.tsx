import React from 'react'
import Bell01Icon from '../assets/icons/Bell01'
import PersonContactIcon from '../assets/icons/personContact'
// import { IoIosNotificationsOutline } from "react-icons/io";
// import userPhoto from '../icons/userPhoto.png'
const Header = () => {
  return (
    <>
        <div className='flex justify-between h-18.5 items-center border-b-1 border-[#E4E4E4] w-full'>
            <div className='w-92.5 h-11 pl-8 rounded-lg'><input type="text"  className='border-1 border-stone-300 text-stone-600 focus:outline-none h-full w-full rounded-lg p-4 ' placeholder='Search' /></div>
                    <div className='flex gap-3 pr-8 '> 
                        <div className='flex justify-center items-center bg-[#F2F4F7] p-1 rounded-xl h-11 w-11 mt-1'><Bell01Icon height={24} width={24}/></div>
                    <div className='flex gap-2'>
                        <div className='flex justify-center items-center  bg-[#F2F4F7] p-1 rounded-full h-11 w-11 mt-1'>
                            <PersonContactIcon height={24} width={24}/>
                            {/* <img src="" className='rounded-full h-11' /> */}
                        </div>
                        <div className=''>
                            <div className='text-xl font-medium'>Muhammad Hamza</div>
                            <div className='text-gray-600'>Contributor</div>
                        </div>
                    </div>
                    </div>
        </div>
    </>
  )
}

export default Header