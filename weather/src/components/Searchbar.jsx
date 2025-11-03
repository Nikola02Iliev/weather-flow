import React, { useEffect, useState } from 'react'



export default function Searchbar({setSearchedCity}) {

  const [searchValue, setSearchValue] = useState("");

  const handleCitySearch = () => {
    setSearchedCity(searchValue.toLowerCase());
    setSearchValue("");
  }



  return (
    <div className='searchbar-container'>
        <div className='relative flex flex-row'>
            <input value={searchValue} onKeyDown={(e)=>{
              if (e.key === "Enter"){
                handleCitySearch();
              }
            }} onChange={(e) => setSearchValue(e.target.value)} className='relative w-full bg-(--dark-olive-brown) text-(--amber-orange) font-bold p-3 rounded-full indent-2 outline-0 transition duration-500 ease-in-out focus:shadow-[3px_4px_5px_var(--amber-orange)] hover:shadow-[-3px_-4px_5px_var(--amber-orange)] placeholder:text-(--amber-orange)' type='text' placeholder='Enter location...' />
            <div className='w-full h-full absolute flex justify-end items-center p-4 pointer-events-none'><i onClick={handleCitySearch} className='fa-solid fa-magnifying-glass pointer-events-auto cursor-pointer text-(--amber-orange)'></i></div>
        </div>
    </div>
  )
}
