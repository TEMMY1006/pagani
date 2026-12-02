import React from 'react'
import PageBanner from '../components/PageBanner'
import Fa from '../components/FAQ/fa'

const FAQs = () => {
  return (
    <div className='text-white' >
      <PageBanner 
        title="FAQs"
        subtitle="Pagani is an Italian luxury car manufacturer known for producing exclusive, high-performance supercars with stunning designs and advanced engineering."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA-HdpQeCVkbPntr7ecw0soIYwu9fs22Sd5e7JUrq2ag&s=10"
        />
<Fa/>
    </div>
  )
}

export default FAQs