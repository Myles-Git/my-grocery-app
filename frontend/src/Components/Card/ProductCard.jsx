import React from "react";
import QuantityCounter from "../UI/QuantityCounter";
import { useCart } from "../Context/CartContext";
import { useState } from "react";

function ProductCard(props) {

  const [quantity, setQuantity] = useState(0);

  const {addToCart} = useCart();

  const handleAddToCart = ()=> {
    
    if(quantity >= 1){
      const itemToAdd = {
      id: props.id,
      image: props.image,
      name: props.name,
      price: props.price,
      quantity: quantity
      };
      addToCart(itemToAdd);
    }
      
  }

  function increaseQuantity(){
    setQuantity(quantity +1)
  }

  function decreaseQuantity(){
    if(quantity >= 1) setQuantity(quantity -1)
  }

  return (
    <div className="product-card">
      <div className = "image-in-card">
        <img src={props.image}/>
      </div>
      <h3>{props.name}</h3>
      <h4>{props.price}</h4>
      <QuantityCounter increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} quantity={quantity}/>
      <button onClick={handleAddToCart} className="submit-button">
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;
