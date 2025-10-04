import React from 'react'
import SingleProducts from './SingleProducts'
import { Container, Row } from 'react-bootstrap'


const AllProducts = ({ pdt }) => {
  return (
    <>
    <Container>
    <Row className="">
      {pdt.map((item, _id) => (
        <SingleProducts key={_id} pdt={item} />
      ))}
    </Row>
    </Container>
    
    </>
  )
}

export default AllProducts
