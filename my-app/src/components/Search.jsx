import React, { useState } from 'react'
import 'react-bootstrap'
function Search({searchInput,setSearchInput}) {

  return (
    <>     
    <div className='d-flex justify-content-center p-5'> 
        <input type="text" className='w-50 form-control'  placeholder='Search...' value={searchInput} onChange={(e)=>{setSearchInput(e.target.value)}}/>
    </div>  
    </>
  )
}

export default Search