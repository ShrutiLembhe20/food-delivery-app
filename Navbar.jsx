import React, { useState } from 'react'
import './Navbar.css'
import { Link } from "react-router-dom";
import { BsCart4 } from "react-icons/bs";
import CartSidebar from './CartSidebar';

const Navbar = ({cart, setCart}) => {

  let [show, setShow]=useState(false)

  return (
    <div className="mainContainer">
      <nav>
        <div className="logo">
          <div className="foodLogo">🍔</div>
          <div>Foodie</div>
        </div>

        <ul className="listItems">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li>
            <Link to={''} onClick={()=>setShow(!show)}><BsCart4 />{cart.length}</Link>
          </li>
        </ul>

      </nav>

       {show && <CartSidebar show={show} setShow={setShow} cart={cart} setCart={setCart}/>}
    
    </div>
  );
};

export default Navbar;