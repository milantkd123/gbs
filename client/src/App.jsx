import React from 'react'
import {Routes,Route} from 'react-router-dom'
import './App.css' 
import Home from './pages/Home.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import Aboutus from './pages/Aboutus.jsx'
import Shop from './pages/Shop.jsx'
import Contact from './pages/Contact.jsx'
import Label from './pages/Label.jsx'
import Ribbon from './pages/Ribbon.jsx'
import Printer from './pages/Printer.jsx'
import Orders from './pages/Orders.jsx'
import Product from './pages/Product.jsx'
import Custom from './pages/Custom.jsx'
import Navbar from './components/Header/Navbar.jsx'
import PrinterPart from './pages/PrinterPart.jsx'
import Footer from './components/Foot/Footer.jsx'
import ScrollToTop from './ScrollToTop.jsx'
import AuthPage from './pages/AuthPage.jsx'
import TermsConditions from './TermsConditions.jsx'

const App = () => {
  return  (
    <>
    <div>
      <ScrollToTop/>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about-us' element={<Aboutus/>} />
        <Route path='/all-products' element={<Shop/>} />
        <Route path='/product/:id' element={<Product/>} />
        <Route path='/product/label' element={<Label/>} />
        <Route path='/product/ribbon' element={<Ribbon/>} />
        <Route path='/product/printer' element={<Printer/>} />
        <Route path='/product/printer-part' element={<PrinterPart/>} />
        <Route path='/product/custom' element={<Custom/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/cart' element={<Cart/>} />
        <Route path='/checkout' element={<Checkout/>} />
        <Route path='/login' element={<AuthPage/>} />
        <Route path='/orders' element={<Orders/>} />
        <Route path='/privacy' element={<TermsConditions/>} />
      </Routes>
      <Footer/>
    </div>
    </>
  )
}

export default App