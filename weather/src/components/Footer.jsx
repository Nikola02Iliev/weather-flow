import React, { useEffect, useState } from 'react'

export default function Footer() {
  const [screenW, setScreenW] = useState(window.innerWidth)

  useEffect(()=>{
    const handleResize = () => {
      setScreenW(window.innerWidth)
    }

    window.addEventListener('resize', handleResize);
    
    const cleanUp = () => {
      window.removeEventListener('resize', handleResize);
    }

    return cleanUp;
  },[])

  return (
    <div className='bg-(--moss-green) p-3 flex flex-col items-center justify-center text-[0.8rem] lg:flex-row lg:gap-4 lg:items-end lg:text-[1rem]'>
      <p className='flex items-end gap-1'>Built by <span className='font-bold'>Nikola Iliev</span><span className='text-xl'>🧑🏻‍💻</span></p>
      {screenW >= 1024 && <div className='w-[1.2px] h-5 bg-black'></div>}
      <p className='flex items-end gap-1'>Data from <span className='font-bold'>Open-Meteo</span><span className='text-xl '>🌤️</span></p>
    </div>
  )
}
