import React from 'react'
import PageBanner from '../components/PageBanner'
import Pol from '../components/Policy/Pol'


const CancellationPolicy = () => {
  return (
    <div className='text-white' >
          <PageBanner 
            title="Cancellation Policy"
            subtitle="Pagani is an Italian luxury car manufacturer known for producing exclusive, high-performance supercars with stunning designs and advanced engineering."
            backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDG70EvCrwVUDZ_sZJZIGEiMzxQLkWUEXqzTX7r2seLw&s=10"
            />
    <Pol/>
        </div>
  )
}

export default CancellationPolicy