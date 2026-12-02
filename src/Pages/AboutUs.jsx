import React from 'react'
import PageBanner from '../components/PageBanner'
import Whoweare from '../components/about/Whoweare'

const AboutUs = () => {
  return (
    <div className='text-white'>
          <PageBanner 
            title="About Us"
            subtitle="CineVerse is a platform for discovering movies and exploring upcoming releases."
            backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8JpwT-1uYh1m-3WTO9PAPGOisH-6quSj96HiZjpF7Rg&s=10"
            />
<Whoweare/>
    </div>
  )
}

export default AboutUs