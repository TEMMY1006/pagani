import { useState } from 'react'
import Slider from '../components/Slider'
import NowShowing from '../components/NowShowing'
import ComingSoon from '../components/Comingsoon'



function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Slider/>
    <NowShowing/>
   <ComingSoon/>
    </>
  )
}

export default Home
