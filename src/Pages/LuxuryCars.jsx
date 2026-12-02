import React from 'react'
import PageBanner from '../components/PageBanner'
import Luxury from '../components/Luxury/Luxury'

const LuxuryCars = () => {
  return (
     <div className='text-white' >
          <PageBanner 
            title="Luxury Cars"
            subtitle="Pagani is an Italian luxury car manufacturer known for producing exclusive, high-performance supercars with stunning designs and advanced engineering."
            backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8QEOHTtr9pLt0ZOg-vIe-pW43ctfHT9AjVUU2iOWY6g&s=10"
            />
    <Luxury/>
        </div>
  )
}

export default LuxuryCars