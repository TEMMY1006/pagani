import React from 'react'
import PageBanner from '../components/PageBanner'
import Amount from '../components/prices/Amount'

const Prices = () => {
  return (
    <div className='text-white'>
          <PageBanner 
            title="Prices"
            subtitle="CineVerse is a platform for discovering movies and exploring upcoming releases."
            backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8JpwT-1uYh1m-3WTO9PAPGOisH-6quSj96HiZjpF7Rg&s=10"
            />
<Amount/>
    </div>
  )
}

export default Prices