import React, { useState } from 'react'
import welcomeImage from '../images/neda-astani-KWTkd7mHqKE-unsplash.jpg'
import { useNavigate } from 'react-router-dom';

export default function WelcomePage() {

  const [isHovered, setIsHovered] = useState(false);
  let navigate = useNavigate();

  return (
    <div>
      <div className={`fixed inset-0 -z-10 grid place-items-center min-h-screen transition-all duration-800 ease-in-out ${isHovered ? 'blur-sm':''}`}>
        <img className='object-cover w-full h-full fixed top-0 left-0' src={welcomeImage} alt='Welcome image'/>
      </div>
        <div className='min-h-screen flex flex-col justify-center items-center'>
          <div className='w-fit flex flex-col justify-center items-center gap-4 sm:gap-8 lg:gap-12 xl:gap-16 xl:min-w-screen'>
            <h1 className='text-[1.3rem] font-extrabold text-center mt-auto text-(--dark-olive-brown) text-shadow-(--text-shadow-welcome-title) sm:text-[2.5rem] lg:text-[3.5rem] xl:text-[5rem]'>Hey there, weather watcher!</h1>
            <p className='text-[0.7rem] text-(--pale-lime) text-center text-shadow-(--text-shadow-welcome-para) font-bold px-2 sm:text-[1rem] lg:text-[1.4rem] xl:text-[2rem]'>Check today’s weather, explore forecasts, and stay prepared for whatever the sky brings.</p>
            <div>
              <button onMouseOver={() => setIsHovered(true)} onMouseOut={() => setIsHovered(false)} onClick={() => navigate('/home')} className='
              block cursor-pointer bg-(--pale-lime) mx-auto px-2 py-2 text-[0.7rem] rounded-tl-2xl rounded-br-2xl font-extrabold border-b-4 border-b-transparent border-t-4 border-t-transparent transition duration-800 ease-in-out text-(--dark-olive-brown) 
              sm:px-4 sm:py-4 sm:text-[1rem] lg:px-6 lg:py-6 lg:text-[1.2rem] xl:px-8 xl:py-8 xl:text-[1.7rem] hover:border-t-(--dark-olive-brown) hover:border-b-(--dark-olive-brown)'>Check the Weather!</button>
            </div>
          </div>
        </div>
    </div>
  )
}
