import { useState , useEffect} from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route, Link } from "react-router";
import Search from './components/Search'
import Card from './components/Card'
import Cart from './components/Cart'
import Wishlist from './components/Wishlist';
function App() {

  const [cart, setCart] = useState([]);

  const [list, setList] = useState([]);

  const [searchInput, setSearchInput] = useState(" ");

  const [loading, setLoading] = useState(true);

  // cartttttt


const totalProducts = cart.reduce((sum, item) => sum +  item.quantity, 0);

  const addToCart = (product) =>
  {

    
      setCart((prevCart) =>{
        // check if product exists
        const productExists = prevCart.find((item) => item.id===product.id);

        if(productExists)
        {
          return prevCart.map((item ) => item.id===product.id ?  { ...item, quantity: item.quantity + 1 } : item )
        }

        return [...prevCart ,{...product, quantity:1}];
      })
      
  }

const removeFromCart = (id) => {
  setCart((prevCart) => prevCart.filter((item) => item.id !== id));
};

const updateQuantity = (id, amount) => {
  setCart((prevCart) =>
    prevCart.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + amount) } 
        : item
    )
  );
};

const clearCart = () => 
{
    setCart([]);
};


// wishlist 


const addToList = (product)=>{

  setList((prevList)=>
  {
    const wishExists = prevList.find((item)=> item.id === product.id);
    if(wishExists)
  {
    return prevList;
  }
  return [...prevList, product]
  })
}


const removeFromList = (id)=>
{
  setList((prevList)=>
    prevList.filter((item)=> item.id !== id)
  )
}

  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
        <Link to="/" className="navbar-brand fw-bold">
          MyShop
        </Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/Cart" className="nav-link">
                Cart ({totalProducts})
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/wishlist" className="nav-link">
                Wishlist
              </Link>
            </li>
          </ul>
        </div>
      </nav>
   {
    loading? (
      <div className='vh-100 bg-dark opacity-75 d-flex justify-content-center align-items-center'>
           <span className="loader "></span>
      </div>   
           ):(
      <Search searchInput={searchInput} setSearchInput={setSearchInput}></Search>
             )
   }
      
      <Routes>       
        <Route index element={<Card addToCart={addToCart} addToList={addToList} searchInput={searchInput} loading={loading} setLoading={setLoading}/>}></Route>
        <Route path='/Cart' element={<Cart cart={cart} clearCart={clearCart} totalProducts ={totalProducts} removeFromCart={removeFromCart} updateQuantity={updateQuantity}/>}></Route>
        <Route path='/wishlist' element={<Wishlist list={list} removeFromList={removeFromList} addToCart={addToCart}/>}/>
      </Routes>
  
    </>
  )
}

export default App
