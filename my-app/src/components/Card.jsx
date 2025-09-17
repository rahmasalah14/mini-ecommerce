import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import './Card.css'
import { useEffect, useState } from "react";
const API_URL ='https://ecommerce.routemisr.com/api/v1/products';

function Card({searchInput, addToCart, addToList , loading , setLoading}) {


  const [products, setProducts] = useState([]);

  // fetching products
  const fetchApi = async( ) => {

    try{
      const response = await fetch(API_URL);
      const data = await response.json();
      // console.log(data);
      setProducts(data.data || []);
      // console.log(products)
    }
    catch(error)
    {
      console.log(`Error:${error}`);     
    }
    finally
    {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchApi();
  }, []);


  //search
    const displayedProducts = searchInput
    ? products.filter(
      (product) =>
        product.title.toLowerCase().includes(String(searchInput).toLowerCase())
      )
    : products;

 if(!loading)
   {
  return (
    <> 
      <div>       
           <div className="container">
              <div className="row">
                  {
                    displayedProducts.map((product) => (

                      <div key={product.id} className="col-lg-3 col-md-4 col-sm-6 myCard ">
                          
                        <div className="inner p-3 rounded-3">
                            <img src={product.images[0]} className="w-100"  />
                            
                            <div className="row justify-content-between mt-3">
                                    <div className="content col-8">
                                        <span>{product.category.name}</span>
                                        <h3 className='fs-4'>{product.title.split(" ").slice(0, 2).join(" ")}</h3>
                                        <p>{product.price} EGP</p>
                                    </div>
                                    <div className="icons col-4 d-flex flex-column align-items-end">
                                        <div>
                                          {product.ratingsAverage}<FontAwesomeIcon icon={faStar} className="ms-1 text-warning fs-5"/>
                                        </div>
                                        <button className="btn" onClick={()=>{addToList(product)}}><FontAwesomeIcon icon={faHeart} className=" fs-5 mt-3" /></button>
                                    </div>
                            </div>

                            <button className='btn btn-success w-100' onClick={()=>{addToCart(product)}} >Add +</button>
                        </div>
                        </div>
                    ))
                  }  
              </div>
           </div>      
      </div>
    </>
  )
}}

export default Card