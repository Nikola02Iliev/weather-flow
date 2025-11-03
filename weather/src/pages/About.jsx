import React, { useEffect, useState } from 'react'

export default function About() {

  return (
    <div className='min-h-screen bg-(--pale-lime) grid grid-cols-1 gap-4'>
        <div className='grid grid-cols-1 p-8 gap-10 lg:grid-cols-2'>
            <div className='group text-right grid grid-cols-1 gap-3 bg-(--dark-olive-brown) p-3 md:p-4 rounded-3xl border-4 border-transparent transition duration-500 ease-in-out hover:border-(--amber-orange) lg:grid-rows-[0.1fr_0.1fr] max-h-[260px]'>
                <div className='w-fit ml-auto -mt-10 bg-(--moss-green) p-3 rounded-2xl max-h-[67px] font-extrabold border-4 border-transparent transition duration-500 ease-in-out group-hover:border-(--amber-orange) md:text-[1.25rem] lg:text-[1.5rem]'>
                    <h1>Short Descripion</h1>
                </div>
                <div className='text-(--pale-lime) md:text-[1.1rem] lg:text-[1.3rem]'>
                    <p>My weather app WeatherFlow is designed to give you accurate, real-time weather information. Whether you’re planning your day or your week, having the latest weather updates helps you make smarter decisions and avoid surprises.</p>
                </div>
            </div>
            <div className='group text-left grid grid-cols-1 gap-8 bg-(--dark-olive-brown) p-5 rounded-3xl border-4 border-transparent transition duration-500 ease-in-out hover:border-(--amber-orange)'>
                <div className='w-fit mr-auto -mt-10 bg-(--moss-green) p-3 rounded-2xl font-extrabold border-4 border-transparent transition duration-500 ease-in-out group-hover:border-(--amber-orange) md:text-[1.25rem] lg:text-[1.5rem]'>
                    <h1>Tech Stack</h1>
                </div>
                <div className='group/react text-right grid grid-cols-1 gap-3 bg-(--amber-orange) p-5 rounded-3xl border-2 border-transparent transition duration-500 ease-in-out hover:border-(--pale-lime)'>
                    <div className='w-fit ml-auto -mt-8 bg-(--moss-green) p-3 rounded-2xl font-bold border-2 border-transparent transition duration-500 ease-in-out group-hover/react:border-(--pale-lime) md:text-[1.1rem] lg:text-[1.3rem]'>
                        <h2>Built with React</h2>
                    </div>
                    <p className='text-(--pale-lime) md:text-[1.1rem] lg:text-[1.3rem]'>WeatherFlow is powered by React, providing a fast, responsive, and seamless user experience.</p>
                </div>
                <div className='group/tailwind text-left grid grid-cols-1 gap-3 bg-(--amber-orange) p-5 rounded-3xl border-2 border-transparent transition duration-500 ease-in-out hover:border-(--pale-lime)'>
                    <div className='w-fit mr-auto -mt-8 bg-(--moss-green) p-3 rounded-2xl font-bold border-2 border-transparent transition duration-500 ease-in-out group-hover/tailwind:border-(--pale-lime) md:text-[1.1rem] lg:text-[1.3rem]'>
                        <h2>Tailwind-styled</h2>
                    </div>
                    <p className='text-(--pale-lime) md:text-[1.1rem] lg:text-[1.3rem]'>I use Tailwind CSS for a modern, clean, and fully responsive design. Every element is intuitive and visually appealing, whether you’re on desktop or mobile.</p>
                </div>
            </div>
            <div className='group text-right grid grid-cols-1 gap-3 bg-(--dark-olive-brown) p-3 md:p-4 rounded-3xl max-h-[200px] border-4 border-transparent transition duration-500 ease-in-out hover:border-(--amber-orange) lg:-mt-60'>
                <div className='w-fit ml-auto -mt-10 bg-(--moss-green) p-3 rounded-2xl max-h-[65px] font-extrabold border-4 border-transparent transition duration-500 ease-in-out group-hover:border-(--amber-orange) md:text-[1.25rem] lg:text-[1.5rem]'>
                    <h1>Powered by Reliable APIs</h1>
                </div>
                <p className='text-(--pale-lime) md:text-[1.1rem] lg:text-[1.3rem]'>We fetch accurate weather data from Open-Meteo and location data from Nominatim, ensuring you get precise forecasts and easy location search anywhere in the world.</p>
            </div>
            <div className='group text-left grid grid-cols-1 gap-3 bg-(--dark-olive-brown) p-3 md:p-4 rounded-3xl border-4 border-transparent [transition-property:border] duration-500 ease-in-out hover:border-(--amber-orange) lg:-translate-x-125 lg:-translate-y-1 lg:min-w-[965px]'>
                <div className='w-fit mr-auto -mt-10 bg-(--moss-green) p-3 rounded-2xl font-extrabold border-4 border-transparent transition duration-500 ease-in-out group-hover:border-(--amber-orange) md:text-[1.25rem] lg:text-[1.5rem]'>
                    <h1>WeatherFlow’s Purpose</h1>
                </div>
                <p className='text-(--pale-lime) md:text-[1.1rem] lg:text-[1.3rem]'>This app was created as a personal project to explore modern frontend technologies. Using React and Tailwind CSS, we focused on building a fast, responsive, and visually appealing interface. Integrating APIs like Open-Meteo and Nominatim gave us hands-on experience with real-time data and location services.</p>
            </div>
        </div>
    </div>
    
  )
}
