import { Card, Col, Button } from "react-bootstrap";
import ProductDetails from './ProductDetails';
import { Link } from "react-router-dom";


const SingleProducts = ({ pdt }) => (
  <>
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
       <Button as={Link} to={`/productdetails/${pdt._id}`} variant="primary">View more </Button>
      </Card.Body>
    </Card>
  </Col>


  </>
)

export default SingleProducts
