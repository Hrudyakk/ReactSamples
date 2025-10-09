import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import './header.css';
import { Link } from 'react-router-dom';
import { BsCartCheckFill } from 'react-icons/bs';
import { useSelector } from 'react-redux';


function Header() {
  const cartItems = useSelector((state) => state.data.cartItems);
  console.log("cart items----------------->", cartItems);



  return (
    
    <Navbar expand="lg" className="header_bg mb-5">
      <Container className='p-2'>
        <Navbar.Brand as = {Link} to='/'>React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as ={Link} to='/'>Home</Nav.Link>
            <Nav.Link as = {Link} to ='/about'>About</Nav.Link>
             <Nav.Link as = {Link} to ='/service'>Services</Nav.Link>
            <Nav.Link as = {Link} to ='/products'>Products</Nav.Link>
             <Nav.Link as = {Link} to ='/gallery'>Gallery</Nav.Link>
            <Nav.Link as = {Link} to ='/contact'>Contact</Nav.Link>
      
          </Nav>
           <Nav className="ms-auto">
           
            <Nav.Link as = {Link} to ='/cartitemsview' className='border border-1 border-light p-2 rounded-3'><BsCartCheckFill className='fs-4'/><sup><span className="bg-white text-dark px-1 border rounded-circle m-1">{cartItems.length}</span></sup></Nav.Link>
           
      
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;