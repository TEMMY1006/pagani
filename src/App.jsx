import { useState } from 'react'
import Header from './components/header'
import Slider from './components/Slider'
import Footer from './components/footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
    <Slider/>
    <Footer/>
    </>
  )
}

export default App
