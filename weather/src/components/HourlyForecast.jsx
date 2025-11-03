import React from 'react'
import HourlyWeatherSlider from './HourlyWeatherSlider'

export default function HourlyForecast({hourlyWeather}) {
  return (
    <div className='grid grid-cols-1 gap-5'>
      <h3 className='text-center font-bold text-xl sm:text-2xl lg:text-3xl'>24 Hourly Weather Forecast</h3>
      <HourlyWeatherSlider hourlyWeather={hourlyWeather} />
    </div>
  )
}
