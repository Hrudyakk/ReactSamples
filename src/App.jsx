
import Header from './components/Header'
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './components/Footer'
import AllProducts from './components/AllProducts'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Service from './components/Service'
import ProductDetails from './components/ProductDetails'
import { useState } from 'react'
import Cart from './components/Cart'

const App = () => {
  const items = [
    { _id:'01',name: "Smart TV", price: 35000, rating: 4.1, image: "https://m.media-amazon.com/images/I/813nQ1zI9DL._AC_UY327_FMwebp_QL65_.jpg" },
    { _id:'02',name: "Smart Phone", price: 25000, rating: 3.9, image: "https://m.media-amazon.com/images/I/71xb2xkN5qL._AC_UY327_FMwebp_QL65_.jpg" },
    {_id:'03', name: "Smart Watch", price: 2000, rating: 4.4, image: "https://m.media-amazon.com/images/I/61IGSSfF-JL._AC_UY327_FMwebp_QL65_.jpg" },
    { _id:'04',name: "Laptop", price: 75000, rating: 3.7, image: "https://m.media-amazon.com/images/I/71fHNU8KnQL._AC_UY327_FMwebp_QL65_.jpg" },
    { _id:'05',name: "Tablets", price: 20000, rating: 4.2, image: "https://m.media-amazon.com/images/I/81-S7eXkoJL._AC_UY327_FMwebp_QL65_.jpg" },
    { _id:'06',name: "Bluetooth Head Phones", price: 3999, rating: 3.5, image: "https://m.media-amazon.com/images/I/71quB2GTUKL._AC_UY327_FMwebp_QL65_.jpg" },
    { _id:'07',name: "Ipad", price: 33000, rating: 3.4, image: "https://m.media-amazon.com/images/I/61kMIKm23VL._AC_UY327_FMwebp_QL65_.jpg" },
    { _id:'08',name: "Bluetooth Speaker", price: 5000, rating: 3.9, image: "https://m.media-amazon.com/images/I/71o6CU8MqVL._AC_UY327_FMwebp_QL65_.jpg" }
  ]

const [cartItem, setCartItem] = useState(0);

  return (
    <>
    <Router>
          <Header cartItem = {cartItem}/>
        <Routes>
            
             <Route path="/" element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/products' element ={<AllProducts pdt={items} setCartItem={setCartItem}/>} />
            <Route path="/productdetails/:id" element={<ProductDetails items={items} />} />

            <Route path='/cartitemsview' element={<Cart />} />

            <Route path='/service' element={<Service />} />
            <Route path='/gallery' element={<Gallery />} />
            <Route path='/contact' element = {<Contact />} />
          
    
      
      
      
      </Routes>

       
      
      <Footer />
      
      </Router>
    </>
  )
}

export default App
