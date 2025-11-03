import React, { useEffect, useState } from 'react'
import weatherCodes from '../helpers/weatherCodes.js'

export default function CurrentWeather({cityInformation, currentWeather}) {

  const [screenW, setScreenW] = useState(window.innerWidth);

  const weatherCodeCurrent = String(currentWeather?.current?.weather_code);
  const dayOrNight = currentWeather?.current?.is_day === 1 ? "day": "night";
  const weather = weatherCodes[weatherCodeCurrent]?.[dayOrNight];


  useEffect(()=>{
    const handleResize = () => {
      setScreenW(window.innerWidth);
    }

    window.addEventListener('resize', handleResize);

    const cleanUp = () => {
      window.removeEventListener('resize', handleResize);
    }

    return cleanUp;

  },[screenW])

  return (
    <div className='grid grid-cols-1 gap-5'>
      <h2 className='text-center font-bold text-2xl sm:text-3xl lg:text-4xl'>Current Weather Forecast</h2>
      <div className='current-weather-container row-span-8'>
        <div className='grid grid-cols-1 place-items-center gap-2 pb-2 lg:grid-cols-[1fr_0.1fr_1fr] lg:gap-0'>
          {screenW >= 1024 ? (
            <div className='grid grid-cols-2 gap-4'>
              <div className='flex flex-col justify-center items-center font-extrabold text-center'>
                <h4 className='text-[3rem] sm:text-[3.5rem] max-w-full'>{cityInformation?.populatedPlace}</h4>
                <h4 className='text-[1rem] sm:text-[1.5rem]'>{cityInformation?.country}</h4>
              </div>
              <div className='grid grid-cols-1 place-items-center'>
                <img className='size-[5rem] sm:size-[8rem]' src={weather?.image} alt='Weather Icon Code' />
                <p className='text-[1.5rem] sm:text-[2rem]'>{Math.round(currentWeather?.current?.temperature_2m)}°C</p>
                <p className='text-[1.5rem] sm:text-[2rem]'>{weather?.description}</p>
              </div>
            </div>
            ):(
            <>
              <div className='flex flex-col justify-center items-center font-extrabold text-center'>
                <h4 className='text-[3rem] sm:text-[3.5rem]'>{cityInformation?.populatedPlace}</h4>
                <h4 className='text-[1rem] sm:text-[1.5rem]'>{cityInformation?.country}</h4>
              </div>
              <div className='grid grid-cols-3 place-items-center'>
                <img className='size-[5rem] sm:size-[8rem]' src={weather?.image} alt='Weather Icon Code' />
                <p className='text-[1.5rem] sm:text-[2rem]'>{Math.round(currentWeather?.current?.temperature_2m)}°C</p>
                <p className='text-[1.5rem] sm:text-[2rem]'>{weather?.description}</p>
              </div>
            </>
          )}
          {(screenW >= 1024) && <div className='w-[0.2rem] h-full bg-black'></div>}
          <div className='grid grid-cols-1 place-items-center gap-4 text-[1.5rem] sm:text-[2rem]'>
            <p>Feels like {Math.round(currentWeather?.current?.apparent_temperature)}°C</p>
            <div className='flex flex-col items-center'>
              <i className='text-gray-500 fa-solid fa-wind'></i>            
              <p>{Math.round(currentWeather?.current?.wind_speed_10m)} km/h</p>
            </div>
            <div className='flex flex-col items-center'>
              <i className='text-blue-400 fa-solid fa-droplet'></i>
              <p>{Math.round(currentWeather?.daily?.precipitation_probability_max[0])}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    
  )
}
