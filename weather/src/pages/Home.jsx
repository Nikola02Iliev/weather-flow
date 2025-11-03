import React, { useEffect, useState } from 'react';
import Searchbar from '../components/Searchbar';
import CurrentWeather from '../components/CurrentWeather';
import SevenDayForecast from '../components/SevenDayForecast';
import HourlyForecast from '../components/HourlyForecast';
import CyrillicToTranslit from 'cyrillic-to-translit-js';




export default function Home({favorites, saveFavorites, locationIsInFavorites, setLocationIsInFavorites}) {
  const [searchedCity, setSearchedCity] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [hourlyWeather, setHourlyWeather] = useState([]);
  const [cityInformation, setCityInformation] = useState(null);
  const [sevenDaysWeather, setSevenDaysWeather] = useState(null);

  const cyrillicToTranslit = new CyrillicToTranslit();
  

  const handleAddFavorites = () => {

    const favoriteLocation = {
      cityInformation,
      latitude:Number(userLocation.latitude),
      longitude:Number(userLocation.longitude),
      isFavorite: true
    };

    const updatedFavorites = [...favorites, favoriteLocation];

    saveFavorites(updatedFavorites);
    setLocationIsInFavorites(true);
  }

  const handleRemoveFavorite = () => {

    const favoriteLocationToDelete = cityInformation.populatedPlace;

    const updatedFavorites = favorites.filter((favoriteLocation)=>{
      return favoriteLocation.cityInformation.populatedPlace !== favoriteLocationToDelete;
    })

    saveFavorites(updatedFavorites);
    setLocationIsInFavorites(false);
  }

  useEffect(()=>{

    if(!cityInformation) return;

    const existingFavorites = JSON.parse(localStorage.getItem("favorites"));

    const favoriteAlreadyExists = existingFavorites.some(favorite => 
      favorite.cityInformation.populatedPlace === cityInformation.populatedPlace
    );

      
    setLocationIsInFavorites(favoriteAlreadyExists);


  },[cityInformation])

  useEffect(() => {
    if (!searchedCity) return;

    const fetchSearchedCityData = async () => {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${searchedCity}&format=json&limit=1`);
        const data = await res.json();

        if (data.length > 0) {
          setUserLocation({
            latitude: data[0].lat,
            longitude: data[0].lon,
          });
        }
      } catch (err) {
        console.error("Error fetching city:", err);
      }
    };

    fetchSearchedCityData();
  }, [searchedCity]);

  useEffect(() => {
    if (searchedCity) return;

    const getUserLocation = () => {
      if (!navigator.geolocation) {
        console.log("Geolocation is not supported in this browser...");
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ latitude, longitude });
        },
        (err) => console.error("Geolocation error:", err)
      );
    };

    getUserLocation();
  }, [searchedCity]);

  useEffect(() => {
    if (!userLocation) return;

    const fetchCurrentWeatherData = async () => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${userLocation.latitude}&longitude=${userLocation.longitude}&daily=precipitation_probability_max&current=apparent_temperature,temperature_2m,weather_code,wind_speed_10m,is_day&forecast_days=1&timezone=auto`
        );
        const data = await res.json();
        setCurrentWeather(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCurrentWeatherData();
  }, [userLocation]);

  useEffect(() => {
    if (!userLocation) return;

    const fetchHourlyWeatherData = async () => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${userLocation.latitude}&longitude=${userLocation.longitude}&hourly=temperature_2m,precipitation_probability,weather_code&forecast_days=3&timezone=auto&daily=sunrise,sunset`
        );
        const data = await res.json();

        const currentDateTime = new Date();
        const times = data.hourly.time;
        const temps = data.hourly.temperature_2m;
        const weatherCodes = data.hourly.weather_code;
        const precipitationProbabilities = data.hourly.precipitation_probability;

        const futureTimes = times
          .map((time, index) => ({ time: new Date(time), index }))
          .filter(({ time }) => time > currentDateTime)
          .slice(0, 24);

        const startIndex = futureTimes[0].index;
        const endIndex = futureTimes[futureTimes.length - 1].index;

        const hourlyWeatherData = futureTimes.map((futureTime, index) => ({
          futureTime,
          futureTemp: temps[startIndex + index],
          futurePrecipitationProbability: precipitationProbabilities[startIndex + index],
          futureWeatherCode: weatherCodes[startIndex + index],
          sunrises: data.daily.sunrise.map((s) => new Date(s)).slice(0, 2),
          sunsets: data.daily.sunset.map((s) => new Date(s)).slice(0, 2),
        }));

        setHourlyWeather(hourlyWeatherData);
      } catch (err) {
        console.error(err);
      }
    };

    fetchHourlyWeatherData();
  }, [userLocation]);

  useEffect(() => {
    if (!userLocation) return;

    const fetchSevenDaysWeatherData = async () => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${userLocation.latitude}&longitude=${userLocation.longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&past_days=1`
        );
        const data = await res.json();

        const sevenDaysWeatherData = data.daily.time.map((futureTime, index) => ({
          futureTime,
          futureTemperatureMax: data.daily.temperature_2m_max[index],
          futureTemperatureMin: data.daily.temperature_2m_min[index],
          futurePrecipitationProbabilityMax: data.daily.precipitation_probability_max[index],
          futureWeatherCode: data.daily.weather_code[index],
        }));

        setSevenDaysWeather(sevenDaysWeatherData);
      } catch (err) {
        console.error(err);
      }
    };

    fetchSevenDaysWeatherData();
  }, [userLocation]);

  useEffect(() => {
    if (!userLocation) return;

    const fetchCityInfo = async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${userLocation.latitude}&lon=${userLocation.longitude}&format=json`
        );
        const data = await res.json();
        const populatedPlace = cyrillicToTranslit.transform(data.address.city || data.address.town || data.address.village);
        const country = data.address.country;
        setCityInformation({ populatedPlace, country });
      } catch (err) {
        console.error(err);
      }
    };

    fetchCityInfo();
  }, [userLocation]);

  if (!userLocation) return;

  return (
    <div className="bg-(--pale-lime) flex-1 grid grid-cols-1 py-6 px-4 gap-5">
      <Searchbar setSearchedCity={setSearchedCity} />
      {locationIsInFavorites ? 
      <div className='w-fit mx-auto md:w-full'><button onClick={handleRemoveFavorite} className='bg-red-600 py-2 px-5 rounded-full text-white text-[1.5rem] border-2 border-transparent transition duration-300 ease-in-out cursor-pointer hover:bg-white hover:text-black hover:border-black md:w-full '>Remove from Favorites</button></div> : 
      <div className='w-fit mx-auto md:w-full'><button onClick={handleAddFavorites} className='bg-(--moss-green) py-2 px-5 rounded-full text-(--pale-lime) text-[1.5rem] border-2 border-transparent transition duration-300 ease-in-out cursor-pointer hover:bg-(--pale-lime) hover:text-(--moss-green) hover:border-(--moss-green) md:w-full '>Add to Favorites</button></div>}
      <CurrentWeather cityInformation={cityInformation} currentWeather={currentWeather} />
      <HourlyForecast hourlyWeather={hourlyWeather} />
      <SevenDayForecast sevenDaysWeather={sevenDaysWeather} />
    </div>
  );
}
