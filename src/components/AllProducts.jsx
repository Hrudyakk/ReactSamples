import React from 'react'
import SingleProducts from './SingleProducts'
import { Container, Row } from 'react-bootstrap'


const AllProducts = ({ pdt, setCartItem }) => {
  return (
    <>
    <Container>
    <Row className="">
      {pdt.map((item, _id) => (
        <SingleProducts key={_id} pdt={item} setCartItem={setCartItem}/>
      ))}
    </Row>
    </Container>
    
    
    </>
  )
}

export default AllProducts
