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
import Planner from './pages/Planner.jsx'
import Plan from './pages/Plan.jsx'
import Profile from './pages/Profile.jsx'
import Contact from './pages/Contact.jsx'
import Chat from './pages/Chat.jsx'
import Activity from './pages/Activity.jsx'

// Route table: every page in the app.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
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
      <Route path="/planner" element={<Planner />} />
      <Route path="/plan" element={<Plan />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/activity" element={<Activity />} />
    </Routes>
  )
}
