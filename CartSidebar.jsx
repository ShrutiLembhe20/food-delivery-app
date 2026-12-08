import React, { useState } from 'react';
import './CartSidebar.css';
import { QRCodeSVG } from 'qrcode.react';

const CartSidebar = ({ show, setShow, cart, setCart }) => {

  const [showQr, setShowQr] = useState(false);

  let addQty = (index) => {
    let newCart = [...cart]
    newCart[index].qty++;
    setCart(newCart)
}

let removeQty = (index) => {
    let newCart = [...cart]
    newCart[index].qty--;

    if (newCart[index].qty === 0) {
        newCart.splice(index, 1)
    }

  setCart(newCart)
}

  const total = cart.reduce((acc, item) => acc + item.price * item.qty,
    0);

  return (
    <div className='sidebar'>

      <button
        onClick={() => setShow(!show)}
        className='closeBtn'>
        ❌
      </button>

      <h2>Your Cart</h2>

      {cart.map((item, index) => {
        return (
          <div className='cartItem' key={index}>

            <img src={item.img} alt={item.name} />

            <div className='cartInfo'>
              <p>{item.name}</p>
              <p>₹{item.price}</p>
            </div>

            <div className='qtyButton'>
              <button onClick={()=>removeQty(index)}>-</button>
              <button>{item.qty}</button>
              <button onClick={()=>addQty(index)}>+</button>
            </div>

          </div>
        );
      })}

      <h3 className="total">
        Total: ₹ {total}
      </h3>

      <button
        className="orderBtn"
        onClick={() => setShowQr(true)}
      >
        Place Order
      </button>

      {showQr && (
        <div className="qrBox" style={{marginTop: '50px', marginLeft: '85px'}}>

          <h2 style={{padding: '10px 20px', marginLeft: '18px'}}>Scan & Pay</h2>

          <QRCodeSVG
            value="siddhi@sbi"
            size={200}
          />

          <h3 style={{padding: '10px 20px', marginLeft: '14px'}}>
            Total Amount: ₹{total}
          </h3>

        </div>
      )}

    </div>
  );
};

export default CartSidebar;