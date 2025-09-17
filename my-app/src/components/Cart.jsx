import React,{useRef, useState} from 'react'

import './Cart.css'

function Cart({cart,clearCart,totalProducts,removeFromCart ,updateQuantity }) {


  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);


  return (
    <>
    <div className="container mt-5">
        <div className="row py-5 px-3 myCart justify-content-between">

            <div className="col-md-3">
                <h2 className='mb-4'>Cart Shop</h2>
                <p>Total Price: <span>{totalPrice}LE</span></p>
            </div>

            <div className="col-md-3 d-flex flex-column align-items-end">
                <button className='btn btn-primary mb-3 checkout'>Check Out</button>
                <p>Total number of items: <span>{totalProducts}</span></p>
            </div>

            <div className="col-lg-12">
              {
              cart.map((p)=>(
                
                <div className='row justify-content-between'>
                      <div className='col-md-2 mb-3'>
                        <img className='w-100' src={p.images[0]} alt={p.title}/>
                      </div>
                      <div className='col-md-6'>
                      
                            <h5>{p.title.split(" ").slice(0, 2).join(" ")}</h5>
                            <span>{p.price * p.quantity}LE</span>
                            <button className='btn text-danger fs-6 ms-3' onClick={()=>removeFromCart(p.id)}>Remove</button>
                       
                      </div>
                      <div className='col-md-4 btnCustom text-end'>
                          <button className='btn btn-outline-success ' onClick={()=>updateQuantity(p.id, 1)}>+</button>
                          <span className='fs-5 mx-2'>{p.quantity}</span>
                          <button className='btn btn-outline-success 'onClick={()=>updateQuantity(p.id,-1)}>-</button>
                      </div>
                      <hr />
                </div>
                
            ))
            }

            </div>

            <button className='btn btn-outline-success col-md-4 clearCart' onClick={()=>clearCart()}>Clear Your Cart</button>
        </div> 
       
    </div>
    </>
  )
}

export default Cart