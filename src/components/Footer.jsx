import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Button, Nav } from 'react-bootstrap';
import pagani from '/pagani.png'
import Form from 'react-bootstrap/Form';

const Footer = () => {
  return (
    <div>
      <footer className='bg-black text-white' >
<Container fluid>

      <Row>

        <Col>
        <img src={pagani} alt="" />
        <p>Escape Reality, Enter the World of Cinema</p>
        <p>CineVerse – Where Every Story Comes Alive. 
Explore endless movies, discover amazing stories,and experience the magic of cinema.
Your world of entertainment, all in one place.</p>


        </Col>

        <Col>
        <h5>Quick Links</h5>
        <Nav>

         <Nav.Link href="/homeandcardetails">Home and Car Details</Nav.Link>

          <Nav.Link href="/luxurycars">Luxury Cars</Nav.Link>

           <Nav.Link href="/vehicleprices">Vehicle Prices</Nav.Link>

             <Nav.Link href="/showtimes">Showtimes</Nav.Link>
</Nav>
        </Col>

        <Col>
<h5>Explore</h5>
<Nav>
<Nav.Link href="/about us">About us and services</Nav.Link>
<Nav.Link href="/contact us">Contact Us</Nav.Link>
<Nav.Link href="/myaccount">My Account</Nav.Link>
<Nav.Link href="/mybookings">My Bookings</Nav.Link>
</Nav>
        </Col>

        <Col>
        <h5>Support</h5>
        <Nav>
        <Nav.Link href="/helpcenterindetails">Help Center in Details</Nav.Link>
<Nav.Link href="/FAQs">FAQs</Nav.Link>
<Nav.Link href="/bookingassistance">Booking Assistance</Nav.Link>
<Nav.Link href="/cancellationpolicy">Cancellation Policy</Nav.Link>
</Nav>
        </Col>

        <Col>
        <h5>Follow us</h5>
        <Nav>
        <Nav.Link href="https://www.facebook.com/PaganiAutomobili/" target=''><i class="fa-brands fa-facebook"></i>Facebook</Nav.Link>
<Nav.Link href="https://www.instagram.com/paganiautomobili/?hl=en" target=''><i class="fa-brands fa-instagram"></i>Instagram</Nav.Link>
<Nav.Link href="https://x.com/PaganiAuto" target=''><i class="fa-brands fa-x-twitter"></i>X(Twitter)</Nav.Link>
<Nav.Link href="https://www.youtube.com/user/PaganiAutomobili" target=''><i class="fa-brands fa-youtube"></i>Youtube</Nav.Link>
</Nav>
        </Col>
        
      

      </Row>

      <Row className='border-top border-secondary mt-5'>
        <Col>
        <h3>Stay Updated with Pagani</h3>
        <p>Get the latest car releases, exclusive offers and car updates delivered to Your inbox</p>
        </Col>
        <Col>
        <Form>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="name@example.com" />
      </Form.Group>

      <Button type='button' style={{backgroundColor: 'red', color: 'white', whiteSpace:'nowrap'}}>Subscribe</Button>
    </Form>
    
        </Col>
      </Row>

      <Row  className='border-top border-secondary mt-5 py-4'>
        <Col>&copy; {new Date().getFullYear()} CineVerse. All Rights Reserved.</Col>
      </Row>
    </Container>
      </footer>
    </div>
  )
}

export default Footer