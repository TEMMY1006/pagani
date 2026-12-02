import React from 'react'
import PageBanner from '../components/PageBanner'
import VehiPrice from '../components/Vehic/VehiPrice'

const VehiclePrices = () => {
  return (
    <div className='text-white' >
          <PageBanner 
            title="Vehicle Prices"
            subtitle="Pagani is an Italian luxury car manufacturer known for producing exclusive, high-performance supercars with stunning designs and advanced engineering."
            backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2lxXpQywt8mTpRKHmaHfob0yXCgDg6eJY3NDjjRj4Tw&s=10"
            />
    <VehiPrice/>
        </div>
  )
}

export default VehiclePrices