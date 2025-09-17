import React from 'react'

function Wishlist({list , removeFromList,addToCart}) {
  return (
    <>
      <div className="container mt-5">
        <div className="row py-5 px-3 myCart justify-content-between">

            <div className="col-md-3">
                <h2 className='mb-4'>Wishlist</h2>
            </div>

            <div className="col-lg-12">
              {
              list.map((p)=>(
                
                <div className='row justify-content-between'>
                      <div className='col-md-2 mb-3'>
                        <img className='w-100' src={p.images[0]} alt={p.title}/>
                      </div>
                      <div className='col-md-6'>
                      
                            <h5>{p.title.split(" ").slice(0, 2).join(" ")}</h5>
                            <button className='btn text-danger fs-6 ms-3' onClick={()=>{removeFromList(p.id)}}>Remove</button>
                       
                      </div>
                      <div className='col-md-4 btnCustom text-end'>
                         <button className='btn btn-outline-success addCart' onClick={()=>{addToCart(p)}}>Add to Cart</button>
                      </div>
                      <hr />
                </div>
                
            ))
            }

            </div>

            
        </div> 
       
    </div>
    
    </>
  )
}

export default Wishlist