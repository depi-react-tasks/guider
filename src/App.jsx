import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Explore from './pages/Explore.jsx'
import HiddenGems from './pages/HiddenGems.jsx'
import Saved from './pages/Saved.jsx'
import Place from './pages/Place.jsx'
import Trip from './pages/Trip.jsx'
import Checkout from './pages/Checkout.jsx'
import Booking from './pages/Booking.jsx'
import Gps from './pages/Gps.jsx'
import Pass from './pages/Pass.jsx'

// Route table. More pages (Explore, Hidden Gems, Place, Trips, Checkout...) come next.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/hidden-gems" element={<HiddenGems />} />
      <Route path="/saved" element={<Saved />} />
      <Route path="/place/:id" element={<Place />} />
      <Route path="/trip" element={<Trip />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/gps" element={<Gps />} />
      <Route path="/pass" element={<Pass />} />
    </Routes>
  )
}
