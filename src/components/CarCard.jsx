import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';

const CarCard = ({ car }) => {
  return (
    <Card className='car-card position-relative border-0'>

      {/* Car Poster */}
      <Card.Img variant="top" src={car.poster} alt='{car.title}'/>

      {/* Top-right age rating badge */}
      {/* <Badge bg="dark" className='car-rating position-absolute top-0 end-0 m-2 p-3'>{car.rating}</Badge> */}

      {/* overlay badge */}
      <div className='car-overlay'>

<div className='text-center'>
        <Button variant='danger' size='sm'>
          <span>▶</span>Check Out
        </Button>
</div>



<div className='div'>
  <div className='bg-black text-white h-100 mt-2'>

{/* Car Title */}
<Card.Title className='text-center'>{car.title}</Card.Title>


{/* Duration and Rating now */}
<div className='dur'>
  <span>⏱️ {car.duration}</span>/ | 
  <span>{car.rating}</span>
</div>

<div className='text-center border-top border-secondary mt-2 py-3'>
{/* Buy Tickets */}
<div className='buy'>
<Button className='text-white'>Buy Ticket</Button>
</div>

<div>
{/* More Info */}
<a href="">More Info ➔</a>
</div>

</div>
</div>

      </div>

      </div>
    </Card>

    
  )
}

export default CarCard