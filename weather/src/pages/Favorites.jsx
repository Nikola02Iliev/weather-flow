import React, { useEffect, useState } from 'react';
import weatherCodes from '../helpers/weatherCodes';
import { useNavigate } from 'react-router-dom';
import ReactPaginate from 'react-paginate';

export default function Favorites({ favorites, saveFavorites }) {
  const [favoriteLocationsInfomation, setFavoriteLocationsInfomation] = useState(null);
  const [favoriteLocationsCurrentTemp, setFavoriteLocationsCurrentTemp] = useState([]);
  const [favoriteLocationsWithCurrentTemp, setFavoriteLocationsWithCurrentTemp] = useState(null);
  const [selectedOption, setSelectedOption] = useState('');
  const [currentPage, setCurrentPage] = useState(0);

  const itemsPerPage = 6;
  const startOffset = currentPage * itemsPerPage;
  const endOffset = (currentPage + 1) * itemsPerPage;
  const currentFavorites = favoriteLocationsWithCurrentTemp?.slice(startOffset, endOffset);
  const pageCount = Math.ceil((favoriteLocationsWithCurrentTemp?.length || 0) / itemsPerPage);

  const handlePageClick = (e) => {
    setCurrentPage(e.selected);
  };

  const navigate = useNavigate();

  const handleRemoveFavorite = (populatedPlace) => {
    const updatedFavorites = favorites
      .map((favoriteLocation) => {
        if (favoriteLocation.cityInformation.populatedPlace === populatedPlace) {
          return { ...favoriteLocation, isFavorite: false };
        }
        return favoriteLocation;
      })
      .filter((favoriteLocation) => favoriteLocation.isFavorite);

    saveFavorites(updatedFavorites);
  };

  useEffect(() => {
    setFavoriteLocationsInfomation(favorites);
  }, [favorites]);

  useEffect(() => {
    if (!favoriteLocationsWithCurrentTemp) return;

    if (selectedOption === '') {
      const originalFavorites = favoriteLocationsInfomation.map((favoriteLocation, index) => {
        return {
          favoriteLocation,
          currentWeather: favoriteLocationsCurrentTemp[index],
        };
      });

      setFavoriteLocationsWithCurrentTemp(originalFavorites);
      return;
    }

    let sorted = [...favoriteLocationsWithCurrentTemp];

    switch (selectedOption) {
      case 'temp-low-to-high':
        sorted.sort((a, b) => a.currentWeather.current.temperature_2m - b.currentWeather.current.temperature_2m);
        break;
      case 'temp-high-to-low':
        sorted.sort((a, b) => b.currentWeather.current.temperature_2m - a.currentWeather.current.temperature_2m);
        break;
      case 'feels-like-temp-low-to-high':
        sorted.sort((a, b) => a.currentWeather.current.apparent_temperature - b.currentWeather.current.apparent_temperature);
        break;
      case 'feels-like-temp-high-to-low':
        sorted.sort((a, b) => b.currentWeather.current.apparent_temperature - a.currentWeather.current.apparent_temperature);
        break;
      case 'populated-place-A-to-Z':
        sorted.sort((a, b) => a.favoriteLocation.cityInformation.populatedPlace.localeCompare(b.favoriteLocation.cityInformation.populatedPlace));
        break;
      case 'populated-place-Z-to-A':
        sorted.sort((a, b) => b.favoriteLocation.cityInformation.populatedPlace.localeCompare(a.favoriteLocation.cityInformation.populatedPlace));
        break;
      default:
        break;
    }

    setFavoriteLocationsWithCurrentTemp(sorted);
  }, [selectedOption]);

  useEffect(() => {
    if (!favoriteLocationsInfomation) return;

    const fetchAllWeatherData = async () => {
      try {
        const allData = await Promise.all(
          favoriteLocationsInfomation.map(async (favoriteLocation) => {
            const res = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${favoriteLocation.latitude}&longitude=${favoriteLocation.longitude}&current=temperature_2m,apparent_temperature,is_day,weather_code&timezone=auto`
            );
            return await res.json();
          })
        );
        setFavoriteLocationsCurrentTemp(allData);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAllWeatherData();
  }, [favoriteLocationsInfomation]);

  useEffect(() => {
    if (!favoriteLocationsCurrentTemp || !favoriteLocationsInfomation) return;

    const joinedfavoriteLocationsAndTemps = favoriteLocationsInfomation.map((favoriteLocation, index) => {
      return {
        favoriteLocation,
        currentWeather: favoriteLocationsCurrentTemp[index],
      };
    });

    setFavoriteLocationsWithCurrentTemp(joinedfavoriteLocationsAndTemps);
  }, [favoriteLocationsCurrentTemp, favoriteLocationsInfomation]);

  if (!favoriteLocationsWithCurrentTemp) return;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-(--pale-lime)">
      {!favorites.length ? (
        <div className="grid grid-cols-1 place-items-center flex-grow">
          <h1 className="text-[2rem] text-var(--dark-olive-brown)">No favorites yet...</h1>
        </div>
      ) : (
        <>
          <div className="flex-grow grid grid-cols-1 place-items-center">
            <div className="grid grid-cols-1 p-4 text-center gap-2">
              <label className="text-[1.4rem] font-bold" htmlFor="sort-favorites">
                Sort By
              </label>
              <select
                className="text-(--amber-orange) bg-(--dark-olive-brown) text-[0.8rem] p-3"
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                id="sort-favorites"
              >
                <option value="">--No Sorting--</option>
                <option value="temp-low-to-high">By Temperature - From Low to High</option>
                <option value="temp-high-to-low">By Temperature - From High to Low</option>
                <option value="feels-like-temp-low-to-high">By Feels Like Temperature - From Low to High</option>
                <option value="feels-like-temp-high-to-low">By Feels Like Temperature - From High to Low</option>
                <option value="populated-place-A-to-Z">By Populated Place - From A to Z</option>
                <option value="populated-place-Z-to-A">By Populated Place - From Z to A</option>
              </select>
            </div>

            <div className="h-full p-8 grid grid-cols-1 place-items-center gap-4 md:grid-cols-2 lg:grid-cols-3">
              {currentFavorites.map((favoriteLocationWithCurrentTemp) => (
                favoriteLocationWithCurrentTemp.favoriteLocation.isFavorite && (
                  <div
                    key={favoriteLocationWithCurrentTemp.favoriteLocation.cityInformation.populatedPlace}
                    onClick={() =>
                      navigate(
                        `/weather/${favoriteLocationWithCurrentTemp.currentWeather.latitude}/${favoriteLocationWithCurrentTemp.currentWeather.longitude}`
                      )
                    }
                    className="grid grid-cols-[1fr_0.5fr_1fr] border-4 border-(--dark-olive-brown) rounded-2xl p-2 h-[150px] max-h-[200px] w-[256px] max-w-[256px] cursor-pointer transition duration-500 ease-in-out hover:rotate-360 hover:shadow-[0px_0px_20px_var(--amber-orange)]"
                  >
                    <div className="grid grid-cols-1 grid-rows-[1fr_0.1fr] text-left">
                      <div>
                        <h4>{favoriteLocationWithCurrentTemp.favoriteLocation.cityInformation.populatedPlace},</h4>
                        <h5>{favoriteLocationWithCurrentTemp.favoriteLocation.cityInformation.country}</h5>
                      </div>
                      <div>
                        <div className="bg-red-600 size-6 flex items-center justify-center rounded-full cursor-pointer transition duration-300 ease-in-out hover:bg-red-950">
                          <i
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveFavorite(favoriteLocationWithCurrentTemp.favoriteLocation.cityInformation.populatedPlace);
                            }}
                            className="fa-solid fa-xmark text-white text-[1rem]"
                          ></i>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 place-items-center">
                      <div className="max-w-[47.36px]">
                        <img
                          src={
                            favoriteLocationWithCurrentTemp.currentWeather?.current.is_day === 1
                              ? weatherCodes[favoriteLocationWithCurrentTemp.currentWeather?.current?.weather_code]?.day.image
                              : weatherCodes[favoriteLocationWithCurrentTemp.currentWeather?.current?.weather_code]?.night.image
                          }
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 grid-rows-[1fr_0.1fr] text-right">
                      <p>{Math.round(favoriteLocationWithCurrentTemp.currentWeather?.current.temperature_2m)}°C</p>
                      <p>Feels like {Math.round(favoriteLocationWithCurrentTemp.currentWeather?.current.apparent_temperature)}°C</p>
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>

          <div className="p-3 w-full">
            <ReactPaginate
              breakLabel="..."
              nextLabel="Next"
              onPageChange={handlePageClick}
              pageRangeDisplayed={3}
              marginPagesDisplayed={1}
              pageCount={pageCount}
              previousLabel="Prev"
              containerClassName="grid grid-cols-1 gap-2 md:flex md:flex-row md:justify-center"
              pageClassName="bg-(--moss-green) text-(--dark-olive-brown) text-center rounded-3xl cursor-pointer md:p-4"
              activeClassName="bg-white text-(--dark-olive-brown) text-center rounded-3xl"
              previousClassName="bg-(--dark-olive-brown) text-(--moss-green) py-2 px-5 text-center rounded-2xl cursor-pointer md:grid md:grid-cols-1 md:place-items-center"
              nextClassName="bg-(--dark-olive-brown) text-(--moss-green) py-2 px-5 text-center rounded-2xl cursor-pointer md:grid md:grid-cols-1 md:place-items-center"
              disabledClassName="opacity-50 cursor-not-allowed pointer-events-none"
            />
          </div>
        </>
      )}
    </div>
  );
}
