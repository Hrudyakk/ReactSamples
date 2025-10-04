import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import './header.css';
import { Link } from 'react-router-dom';


function Header() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid className='header_bg p-4 mb-5'>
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
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;