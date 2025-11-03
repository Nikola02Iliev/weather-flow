import React, { useEffect } from 'react'
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import weatherCodes from '../helpers/weatherCodes.js';


export default function HourlyWeatherSlider({hourlyWeather}) {

  return (
    <div>
        <Splide options={{
            height: '10rem',
            arrows: false,
            pagination:false,
            drag:'free',
            breakpoints:{
                2560:{
                    perPage: 9
                },
                768:{
                    perPage: 6
                },
                320:{
                    perPage:3
                }
            }
        }}

        >
            {hourlyWeather.map((weather)=>{

                const currentTime = new Date(weather.futureTime.time);
                const sunrise1 = new Date(weather.sunrises[0]);
                const sunset1 = new Date(weather.sunsets[0]);
                const sunrise2 = new Date(weather.sunrises[1]);
                const sunset2 = new Date(weather.sunsets[1]);

                const isDay =
                    (currentTime > sunrise1 && currentTime < sunset1) ||
                    (currentTime > sunrise2 && currentTime < sunset2);

                return(
                    <SplideSlide>
                    <div className='h-full grid place-items-center'>
                        <div className='grid grid-cols-1 place-items-center gap-1'>
                            <p>{`${weather.futureTime.time.getHours()}:${weather.futureTime.time.getMinutes()}${weather.futureTime.time.getSeconds()}`}</p>
                            <div><img className="size-[3rem]" src={
                            isDay ? 
                            weatherCodes[weather.futureWeatherCode].day.image : 
                            weatherCodes[weather.futureWeatherCode].night.image}
                            alt="Weather Code"
                        />
                            </div>
                            <p>{`${Math.round(weather.futureTemp)}`}°C</p>
                            <div className='flex flex-row items-center'>
                                <i className='text-blue-400 fa-solid fa-droplet'></i>
                                <p>{`${weather.futurePrecipitationProbability}%`}</p>
                            </div>
                        </div>
                    </div>
                </SplideSlide>
                )
            })}
            
        </Splide>
    </div>
  )
}
