import React from 'react'
import { Button, Col, Container, Image, Row, Table } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { MdDelete } from 'react-icons/md';
import { decrementQuantity, incrementQuantity, removeCartItem } from '../redux/cartSlice';
import './cart.css';

const Cart = () => {
  const cartItems = useSelector((state) => state.data.cartItems);

  const dispatch = useDispatch()

  const handleRemove = (i) =>{

    dispatch(removeCartItem(i))

  }

  const increaseQuantity = (i) =>{
    dispatch(incrementQuantity(i))
  }
   const decreaseQuantity = (i) =>{
    dispatch(decrementQuantity(i))
  }

 const totalAmount = cartItems.reduce((total,product)=>{
  return total + product.price*product.quantity
 },0)

console.log(totalAmount)


  return (
    <div>
    
      <Container>
          <h3>Cart items</h3>
        <Row>
          {cartItems.length > 0 ? (
            <Col>
              <Table responsive="sm">
                <thead>
                  <tr>
                    <th className='text-center' style={{verticalAlign:'middle'}}>#</th>
                    <th className='text-center' style={{verticalAlign:'middle'}}>Product</th>
                    <th className='text-center' style={{verticalAlign:'middle'}}>Price</th>
                    <th className='text-center' style={{verticalAlign:'middle'}}>Quantity</th>
                    <th className='text-center' style={{verticalAlign:'middle'}}>image</th>
                    <th className='text-center' style={{verticalAlign:'middle'}}>Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item, index) => (
                    <tr key={index}>
                      <td className='text-center' style={{verticalAlign:'middle'}}>{index + 1}</td>
                      <td className='text-center' style={{verticalAlign:'middle'}}>{item.name}</td>
                      <td className='text-center' style={{verticalAlign:'middle'}}>{item.price}</td>
                      {/* <td className='text-center' style={{verticalAlign:'middle'}}>{item?.quantity ?? 1}</td> */}
                         <td className='text-center' style={{verticalAlign:'middle'}}>
                          <div>
                            <Button variant='danger' onClick={()=>decreaseQuantity(index)} disabled = {item?.quantity < 2 ? true:false}> - </Button>


                            <input type='text' readOnly value={item?.quantity??1} className='input_style'/>
                            <Button variant='success' onClick={()=>increaseQuantity(index)}> + </Button>
                          
                          </div></td>
                      <td className='text-center' style={{verticalAlign:'middle'}}><Image src={item.image} style={{width:'80px'}}/></td>
                      <td className='text-center' style={{verticalAlign:'middle', cursor:'pointer'}}><span className='p-1 border border-1 border-danger mt-5 rounded-1'><MdDelete className='text-danger' onClick={()=>handleRemove(index)}/></span></td>
                    </tr>
                                        
                  ))}
                  <tr className='bg-secondary'>
                    <td colSpan={6} className='text-end bg-light'>Total Amount: Rs: <b>{totalAmount.toFixed(2)}</b></td>
                  </tr>
                </tbody>
              </Table>
            </Col>
          ) : (
            <Col>
              <h3>Cart is empty</h3>
            </Col>
          )}
        </Row>
      </Container>
    </div>
  )
}

export default Cart
