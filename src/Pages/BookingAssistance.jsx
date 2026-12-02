import React from 'react'
import PageBanner from '../components/PageBanner'
import Assist from '../components/Assistance/Assist'

const BookingAssistance = () => {
  return (
     <div className='text-white' >
          <PageBanner 
            title="Booking Assistance"
            subtitle="Pagani is an Italian luxury car manufacturer known for producing exclusive, high-performance supercars with stunning designs and advanced engineering."
            backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0lyzMCku0CtqSqv7ry21Eys7P2EeockLp7vyRYy1RJg&s=10"
            />
    <Assist/>
        </div>
  )
}

export default BookingAssistance