import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import NowShowingPage from './pages/NowShowingPage'
import ComingSoonPage from './pages/ComingSoonPage'
import Header from './components/Header'
import Footer from './components/Footer'
import LuxuryCars from './Pages/LuxuryCars'
import VehiclePrices from './Pages/VehiclePrices'
import Showtimes from './Pages/Showtimes'
import AboutUsandServices from './Pages/AboutUsandServices'
import MyBookings from './Pages/MyBookings'
import MyAccount from './Pages/MyAccount'
import ContactUs from './Pages/ContactUs'
import FAQs from './Pages/FAQs'
import BookingAssistance from './Pages/BookingAssistance'
import CancellationPolicy from './Pages/CancellationPolicy'
import AboutUs from './Pages/AboutUs'
import Cars from './Pages/Cars'
import Prices from './Pages/Prices'
import SignUp from './Pages/SignUp'


const App = () => {
  return (
   <BrowserRouter>
   <Header/>

   
   <Routes>

    <Route path='/' element={<Home/>}/>
    <Route path='/nowshowing' element={<NowShowingPage/>}/>
    <Route path='/comingsoon' element={<ComingSoonPage/>}/>
    <Route path='/cars' element={<Cars/>}/>
    <Route path='/prices' element={<Prices/>}/>
    <Route path='/luxurycars' element={<LuxuryCars/>}/>
    <Route path='/vehicleprices' element={<VehiclePrices/>}/>
    <Route path='/showtimes' element={<Showtimes/>}/>
    <Route path='/aboutusandservices' element={<AboutUsandServices/>}/>
    <Route path='/mybookings' element={<MyBookings/>}/>
    <Route path='/myaccount' element={<MyAccount/>}/>
    <Route path='/contact' element={<ContactUs/>}/>
    <Route path='/faqs' element={<FAQs/>}/>
    <Route path='/bookingassistance' element={<BookingAssistance/>}/>
    <Route path='/cancellationpolicy' element={<CancellationPolicy/>}/>
    <Route path='/about' element={<AboutUs/>}/>
    <Route path='/signup' element={<SignUp/>}/>
    
  


   





   </Routes>
   <Footer/>
   
   
   
   </BrowserRouter>
  )
}

export default App