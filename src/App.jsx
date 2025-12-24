import{useState,useEffect}from'react';
import './index.css';
function App(){
  const[product,setproduct]=useState([]);
  const[cart,setcart]=useState([]);
  const[hide,sethide]=useState(false);

  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then(res=>res.json())
    .then(data=>setproduct(data))
    .catch(err=>console.log("error fetched: ",err))
  },[])
  function selectedproduct(cartitems){
    setcart([...cart,cartitems])
  }
  function deletebutton(id){
    const deleteditem=cart.filter(item=>item.id!==id)
    setcart(deleteditem);
  }
  return(
    <>
    <div style={{width:"full",height:"100px",backgroundColor:"red",borderRadius:"10px"
      ,display:"flex",justifyContent:"space-between",alignItems:"center"
    }}>
      <h1 style={{fontSize:"2rem"}}>My store</h1>
      <button onClick={()=>{sethide(!hide)}}>🛒cart({cart.length})</button>
    </div>
    {hide &&(
      <div>
        <h3>Cart Items</h3>
        {cart.length===0 ? (
          <p>no items in cart</p>
        ):(
          cart.map((element,index)=>{
            return(
            <div key={index}>
              <p>{element.title}</p>
              <p>{element.price}</p>
              <button onClick={()=>deletebutton(element.id)}>delete</button>
            </div>
            )
          })
        )}
      </div>
    )}
    <div className="box">
      <h1 className="title">Fake Store Products</h1>
      <div className="grid">
        {product.map((products)=>{
          return(
            <div key={products.id} className="card">
              <img src={products.image} className="image"/>
              <h4>{products.title}</h4>
              <p>${products.price}</p>
              <button style={{border:"none",cursor:"pointer"}} onClick={()=>{selectedproduct(products)}}>Add to cart</button>
            </div>
          );
        })}
      </div>
    </div>
    </>
  )
}


export default App