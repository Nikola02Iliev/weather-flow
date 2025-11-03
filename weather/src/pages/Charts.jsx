import React, { useEffect, useState } from "react";
import LastThreeMonthsAreaChart from "../components/LastMonthAreaChart";
import LastMonthLineChart from "../components/LastMonthLineChart";
import LastMonthBarChart from "../components/LastMonthBarChart";
import CyrillicToTranslit from 'cyrillic-to-translit-js';


export default function Charts() {
  const [weather, setWeather] = useState([]);
  const currentDate = new Date();
  let startDate = new Date();
  startDate.setMonth(currentDate.getMonth() - 1);
  const monthsNames = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
  const [selectedChart, setSelectedChart] = useState('area-chart');
  const [userLocation, setUserLocation] = useState(null);
  const [locationInfo, setLocationInfo] = useState(null);
  const [searchedLocationValue, setSearchedLocationValue] = useState('');
  const [searchedLocation, setSearchedLocation] = useState(null);

  const cyrillicToTranslit = new CyrillicToTranslit();  


  const handleSearhClick = () => {
    setSearchedLocation(searchedLocationValue.toLocaleLowerCase());
    setSearchedLocationValue('');
  }  

  useEffect(()=>{
    if(!searchedLocation) return;

    const fetchDataSearchedLocation = async () => {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?city=${searchedLocation}&format=json&limit=1`
      );
      const data = await res.json();
      const lat = data[0].lat;
      const lon = data[0].lon;
      setUserLocation({
        lat,
        lon
      });
    }

    fetchDataSearchedLocation();


  },[searchedLocation])

  useEffect(()=>{

    if(searchedLocation) return;

    const getUserCurrentLocation = () => {
      if('geolocation' in navigator){
        navigator.geolocation.getCurrentPosition(
          (position)=>{
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            setUserLocation({lat, lon});
          },
          (error)=>{
            console.error('Error getting user location:', error);      
          }
        )
      }
      else{
        console.error('Geolocation is not supported by this browser...');
        return;
      }
    }

    getUserCurrentLocation();
  },[])

  

  
  useEffect(() => {

    if (!userLocation) return;

    const fetchData = async () => {
      
      const res = await fetch(
        `https://historical-forecast-api.open-meteo.com/v1/forecast?latitude=${userLocation.lat}&longitude=${userLocation.lon}&start_date=${startDate.toLocaleDateString('en-CA')}&end_date=${currentDate.toLocaleDateString('en-CA')}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
      );
      const data = await res.json();

      const dataForChart = data.daily.time.map((time, index)=>{
        
        const timeInDate = `${monthsNames[new Date(time).getUTCMonth()]}, ${new Date(time).getUTCDate()}`;

        return{
          date: timeInDate,
          maxTemp: Math.round(data.daily.temperature_2m_max[index]),
          minTemp: Math.round(data.daily.temperature_2m_min[index])
        }
      })
      
      setWeather(dataForChart);

    };

    fetchData();
  }, [userLocation]);

  useEffect(()=>{

    if (!userLocation) return;

    const fetchLocationInfo = async() => {

      try{
        const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${userLocation.lat}&lon=${userLocation.lon}&format=json`
        )
        const data = await res.json();
        const populatedLocation = cyrillicToTranslit.transform(data.address.city || data.address.town || data.address.village);
        const country = cyrillicToTranslit.transform(data.address.country);
        setLocationInfo({populatedLocation, country});
      }
      catch(err){
        console.error(err);
      }
      
    }

    fetchLocationInfo();

  },[userLocation])




  if (!weather.length || !weather || !locationInfo) return;

  return (
    <div className='min-h-screen bg-(--pale-lime) grid grid-cols-1 place-items-center place-content-around gap-6'>
      <div className='caret-transparent relative w-full p-8'>
        <input className='w-full border-y-4 border-transparent py-3 indent-3 rounded-3xl text-(--dark-olive-brown) bg-(--amber-orange) outline-0 transition duration-300 ease-in-out focus:border-y-(--dark-olive-brown) placeholder:text-(--dark-olive-brown)' placeholder='Enter location...' type="text" value={searchedLocationValue} onChange={(e) => setSearchedLocationValue(e.target.value)} />
        <i className='fa-solid fa-magnifying-glass cursor-p absolute top-0 right-0 pr-16 pt-12.5 caret-transparent cursor-pointer' onClick={handleSearhClick}></i>
      </div>
      <div className='grid grid-cols-1 gap-1.5 text-center'>
        <p className='text-2xl md:text-3xl lg:text-5xl'>{locationInfo.populatedLocation}</p>
        <p className='text-xl md:text-2xl lg:text-3xl'>{locationInfo.country}</p>
      </div>
      <div className='grid grid-cols-1 gap-4 place-items-center'>
        <label className='text-md md:text-lg' htmlFor='chart-input'>Choose Chart</label>
        <select onChange={(e) => setSelectedChart(e.target.value)} className='px-7 py-3 border-1 outline-0' id='chart-input'>
          <option value='area-chart'>Area Chart</option>
          <option value='line-chart'>Line Chart</option>
          <option value='bar-chart'>Bar Chart</option>
        </select>
      </div>

      {selectedChart === 'area-chart' && <LastThreeMonthsAreaChart weather={weather} />}
      {selectedChart === 'line-chart' && <LastMonthLineChart weather={weather} />}
      {selectedChart === 'bar-chart' && <LastMonthBarChart weather={weather} />}

    </div>
  );
}
