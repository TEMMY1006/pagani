import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CarCard from './CarCard';

const NowShowing = () => {


const car = [
  { id: 1, 
    title: "Pagani: Huayra",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfpWy1BokFbyRQEE9Ce_8TtvNbgF_R5LN5-h7Z6gS-cA&s=10"
  },

  { id: 2, 
    title: "Pagani: Zonda",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBv355Zkx0uRg98Y2ie_TnJmEl8HXIUyuGgu8GIL3yIQ&s"
  },

  { id: 3, 
    title: "Zonda Revolucion",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOCrJLvne-1Lf1RU7KuDjcXUoMi-pJqwWEQSuAZAUoWg&s=10"
  },

  { id: 4, 
    title: "Pagani",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3kDxmCIDIGGsdkU5Q7al62RaNZKCaRza94_xI0TTF6w&s=10"
  },

  { id: 5, 
    title: "Koleosho",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsiSYWKRsz5_fieNqFklctuyDukHSGWRjxsODS-BmQ6Q&s=10"
  },

  { id: 6, 
    title: "No fury",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS-wpSrIashtl5gDQSnlycB4TE8ji5ZK6nqDeYudFytA&s=10"
  },

  { id: 7, 
    title: "Warlord",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHZ5JI2smLKgDz58iP6hFwVL525VK45rItwvzSk8ILZA&s=10"
  },

  { id: 8, 
    title: "Ip Man",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsiSYWKRsz5_fieNqFklctuyDukHSGWRjxsODS-BmQ6Q&s=10"
  },
  { id: 9, 
    title: "Ip Man",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3c-fWXjEYu5DITrBpaCqE9nzItOMCuIPJv00VfdTUhw&s=10"
  },
  { id: 10, 
    title: "Ip Man",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK8NSQram-oCcdtsVmjKwQMlLh6UdIHdUX564UIuEBRQ&s=10"
  },
  { id: 11, 
    title: "Ip Man",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC4Gx2cCOQ7qq_pZNtjNJt_AJYvTGPFTNOIyCKBJDMYQ&s=10"
  },
  { id: 12, 
    title: "Ip Man",
    duration: "3h 00min",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwTKymXEjiyYCpTAllmx6S0xsCiJ-yzyq28UHUPtAhoA&s=10"
  },
]




  return (
    <div>
        <section className='now-showing bg-dark text-white py-5 px-0'>
          <Container >
<div>
  <h2>Now Available</h2>
</div>





      <Row>
        {car.map((car) => (

          <Col lg={2} key={car.id}>
            
            <CarCard car={car}/>
          </Col>
        ))
}
      </Row>
    </Container>




        </section>
    </div>
  )
}

export default NowShowing