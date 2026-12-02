import React from 'react'
import PageBanner from '../components/PageBanner'
import Cont from '../components/contact/Cont'


const ContactUs = () => {
  return (
     <div className='text-white' >
          <PageBanner 
            title="Contact Us"
            subtitle="Pagani is an Italian luxury car manufacturer known for producing exclusive, high-performance supercars with stunning designs and advanced engineering."
            backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYBd4D9UmKlwxsPF7yXkT5jIvc9om5mDhmuhW8MdBVDQ&s=10"
            />
   <Cont/>
        </div>
  )
}

export default ContactUs