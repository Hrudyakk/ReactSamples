import { Card, Col, Button } from "react-bootstrap";
import ProductDetails from './ProductDetails';
import { Link } from "react-router-dom";
import { useState } from "react";
import {useDispatch} from 'react-redux';
import {addToCart} from '../redux/cartSlice';

const SingleProducts = ({ pdt, setCartItem }) => {

  const dispatch = useDispatch();

  // let addItems = ()=>{

  //   setCartItem((prev)=>prev+1
  //   )
  //   alert(`You have added ${pdt.name} to cart`)

  // }
 
  const handleAddtoCart = ()=>{
    dispatch(addToCart(pdt))
  }

//   const handleAddtoCart = () => {                   if not working add this 
//   dispatch(addToCart({ ...pdt, id: pdt._id }));
// };

  return (
    <Col lg={3} md={4} sm={6} xs={12} className="p-2">
      <Card className='border border-1 rounded-3 bg-light d-flex flex-column justify-content-center align-items-center pt-4'>
        <Card.Img
          variant="top"
          src={pdt.image}
          style={{ width: "150px", height: "180px", objectFit: "contain" }}
        />
        <Card.Body className="text-center">
          <Card.Title className='py-2'>{pdt.name}</Card.Title>
          <Card.Text>Price: ₹{pdt.price}</Card.Text>
          <Card.Subtitle className='py-2'>Rating: {pdt.rating}</Card.Subtitle>

          {/* View More Button */}
          <Button as={Link} to={`/productdetails/${pdt._id}`} variant="outline-dark">
            View more
          </Button>

         
          {/* <Button 
            className="ms-2" 
            variant="dark" 
            onClick={() => setCartItem(cartItem + 1)}
          >
            + {cartItem}
          </Button> */}

          <Button 
            className="ms-2" 
            variant="dark" onClick={handleAddtoCart}>
          Add Item
          </Button>
          
        </Card.Body>
      </Card>
    </Col>
  );
};

export default SingleProducts;
