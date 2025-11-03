import { Route, Routes, useLocation } from "react-router-dom"
import { useLocalStorage } from "@uidotdev/usehooks";
import WelcomePage from "./pages/WelcomePage"
import Home from "./pages/Home"
import Favorites from "./pages/Favorites"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import { useState } from "react";
import Weather from "./pages/Weather";
import About from "./pages/About";
import Charts from "./pages/Charts";



function App() {

  const location = useLocation();

  const isInWelcomePage = location.pathname === "/";

  const [favorites, saveFavorites] = useLocalStorage("favorites", []);
  const [locationIsInFavorites, setLocationIsInFavorites] = useState(false);



  return (
    <div className='min-h-screen flex flex-col justify-center mx-auto max-w-[1024px] break-words overflow-hidden'>
      {!isInWelcomePage && <Navbar />}
      <Routes>
        <Route path='/' element={<WelcomePage />} />
        <Route path='/home' element={<Home favorites={favorites} saveFavorites={saveFavorites} locationIsInFavorites={locationIsInFavorites} setLocationIsInFavorites={setLocationIsInFavorites} />} />
        <Route path='/favorites' element={<Favorites favorites={favorites} saveFavorites={saveFavorites} locationIsInFavorites={locationIsInFavorites} setLocationIsInFavorites={setLocationIsInFavorites}/>} />
        <Route path="/weather/:latitude/:longitude" element={<Weather favorites={favorites} saveFavorites={saveFavorites} locationIsInFavorites={locationIsInFavorites} setLocationIsInFavorites={setLocationIsInFavorites}  />} />
        <Route path='/about' element={<About />} />
        <Route path='/charts' element={<Charts />} />
      </Routes>
      {!isInWelcomePage && <Footer />}
    </div>
  )
}

export default App
