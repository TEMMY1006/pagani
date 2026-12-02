import React from 'react'
import PageBanner from '../components/PageBanner'
import Time from '../components/Showtime/Time'

const Showtimes = () => {
  return (
    <div className='text-white' >
          <PageBanner 
            title="Showtimes"
            subtitle="Pagani is an Italian luxury car manufacturer known for producing exclusive, high-performance supercars with stunning designs and advanced engineering."
            backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlVwjc88uomO5gCf1PTeRsEPbwx-A23cSjoFDklu-ggA&s=10"
            />
    <Time/>
        </div>
  )
}

export default Showtimes