import React from 'react'
import { useNavigate } from 'react-router-dom'
import logo from '../images/weather-svgrepo-com.svg'

export default function Navbar() {
  let navigate = useNavigate();

  return (
    <div className='bg-(--light-green-apple) p-4 flex flex-row items-center'>
      <span className='flex-1'><img src={logo} width={50} className='cursor-pointer' onClick={() => navigate('/home')} /></span>
      <div className='flex flex-row gap-3'>
        <span className='cursor-pointer' onClick={() => navigate('/home')}>Home</span>
        <span className='cursor-pointer' onClick={() => navigate('/favorites')}>Favorites</span>
        <span className='cursor-pointer' onClick={() => navigate('/about')}>About</span>
        <span className='cursor-pointer' onClick={() => navigate('/charts')}>Charts</span>
      </div>
    </div>
  )
}
