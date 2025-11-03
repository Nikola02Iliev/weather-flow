import React from 'react';
import weatherCodes from '../helpers/weatherCodes';

export default function SevenDayForecast({ sevenDaysWeather }) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  if (!sevenDaysWeather) return null;

  return (
    <div className="grid grid-cols-1 gap-5">
      <h3 className="text-center font-bold text-xl sm:text-2xl lg:text-3xl">
        7 Day Weather Forecast
      </h3>

      {sevenDaysWeather.map((weather, index) => {
        const futureTimeToDate = new Date(weather.futureTime); // ✅ fixed name

        if (index === 0) {
          return (
            <div
              key={index}
              className="grid grid-cols-2 items-center sm:text-[1.3rem] md:text-[1.6rem] lg:text-[1.9rem]"
            >
              <div>
                <p>Yesterday</p>
              </div>
              <div>
                <div className="flex flex-row items-center justify-end gap-2">
                  <p>{Math.round(weather.futureTemperatureMax)}°C</p>
                  <p>{Math.round(weather.futureTemperatureMin)}°C</p>
                </div>
              </div>
            </div>
          );
        }

        if (index === 1) {
          return (
            <div
              key={index}
              className="grid grid-cols-4 items-center sm:text-[1.3rem] md:text-[1.6rem] lg:text-[1.9rem]"
            >
              <p>Today</p>
              <div className="flex flex-row w-fit mx-auto">
                <div><i className="text-blue-400 fa-solid fa-droplet"></i></div>
                <p>{weather.futurePrecipitationProbabilityMax}%</p>
              </div>
              <div className="w-fit mx-auto flex">
                <div className="size-[2rem] sm:size-[2.5rem] md:size-[3rem] lg:size-[3.5rem]">
                  <img
                    src={weatherCodes[weather.futureWeatherCode]?.day?.image}
                    alt=""
                  />
                </div>
              </div>
              <div className="flex flex-row items-center justify-end gap-2">
                <p>{Math.round(weather.futureTemperatureMax)}°C</p>
                <p>{Math.round(weather.futureTemperatureMin)}°C</p>
              </div>
            </div>
          );
        }

        return (
          <div
            key={index}
            className="grid grid-cols-4 items-center sm:text-[1.3rem] md:text-[1.6rem] lg:text-[1.9rem]"
          >
            <p>{days[futureTimeToDate.getDay()]}</p>
            <div className="flex flex-row w-fit mx-auto">
              <div><i className="text-blue-400 fa-solid fa-droplet"></i></div>
              <p>{weather.futurePrecipitationProbabilityMax}%</p>
            </div>
            <div className="w-fit mx-auto">
              <div className="size-[2rem] sm:size-[2.5rem] md:size-[3rem] lg:size-[3.5rem]">
                <img
                  src={weatherCodes[weather.futureWeatherCode]?.day?.image}
                  alt=""
                />
              </div>
            </div>
            <div className="flex flex-row items-center justify-end gap-2">
              <p>{Math.round(weather.futureTemperatureMax)}°C</p>
              <p>{Math.round(weather.futureTemperatureMin)}°C</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
