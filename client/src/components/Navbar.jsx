import React, { useContext } from 'react'
import {assets} from '../assets/assets';
import { Navigate, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Navbar = () => {

    const navigate = useNavigate();
    const {user, setShowLogin ,logout , credit} = useContext(AppContext)

  return (
    <div className='flex items-center justify-between py-4'>
      <img onClick={()=>navigate('/')} src={assets.logo} alt="" className='w-28 sm:w-32 lg:w-40' />

      <div className='flex'>
        {user 
        ? 
            <div className='flex items-center gap-2 sm:gap-3'>
                <button onClick={() => navigate('/buy')} className='flex items-center gap-2 bg-blue-100 px-4 sm:px-6 py-1.5 sm:py-3 rounded-full hover:scale-105 transition-all duration-700'>
                    <img className='w-5' src={assets.credit_star} alt="credit" />
                    <p className='text-xs sm:text-sm font-medium text-gray-600'>Credits Left : {credit}</p>
                </button>
                <p className='text-gray-600 max-sm:hidden pl-4'>Hi, {user.name}</p>
               <div className='relative group'>
                <img className='w-10 drop-shadow' src={assets.profile_icon} alt="" />
                <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-black pt-12 rounded'>
                    <ul className='list-none m-0 p-1 bg-white rounded-md border text-sm'>
                        <li onClick={logout} className='py-1 px-1 pr-10 cursor-pointer'>Logout</li>
                    </ul>

                </div>
               </div>
            </div>
        :
            <div className='flex items-center gap-2 sm:gap-5'>
                <p onClick={()=> navigate('/buy')} className='cursor-pointer'>Pricing</p>
                <button onClick={()=> setShowLogin(true)} className='bg-zinc-800 text-white px-7 py-2 sm:px-10 cursor-pointer rounded-full text-sm'>Login</button>
            </div>
        }

      </div>
    </div>
  )
}

export default Navbar;
