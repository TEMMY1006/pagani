import Carousel from 'react-bootstrap/Carousel';
import pag1 from '../assets/slider/pag1.jpg'
import pag2 from '../assets/slider/pag2.jpg'
import pag3 from '../assets/slider/pag3.jpg'
import pag4 from '../assets/slider/pag4.jpg'




function Slider() {
  return (
    <Carousel>

      <Carousel.Item>
        <img src={pag1} alt="" />
      </Carousel.Item>

      <Carousel.Item>
        <img src={pag2} alt="" />
      </Carousel.Item>

      <Carousel.Item>
        <img src={pag3} alt="" />
      </Carousel.Item>

<Carousel.Item>
        <img src={pag4} alt="" />
      </Carousel.Item>

    </Carousel>
  );
}

export default Slider;