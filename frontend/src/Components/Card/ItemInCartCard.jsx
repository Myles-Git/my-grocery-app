import React from "react";
import QuantityCounter from "../UI/QuantityCounter";
import { useCart } from "../Context/CartContext";
import { useState } from "react";

function ItemInCartCard(props) {

  const[quantityInCart, setQuantityInCart] = useState(props.quantity);
  const {updateItemQuantity, removeFromCart} = useCart();

  const handleIncreaseQuantity = ()=>{
    const newQuantity = props.quantity +1;
    updateItemQuantity(newQuantity, props.item);
  }

  const handleDecreaseQuantity = ()=>{
    if(props.quantity >= 2){
       const newQuantity = props.quantity -1;
       updateItemQuantity(newQuantity, props.item);
    }
  }

  const handleRemoveFromCart = ()=>{
    removeFromCart(props.item);
  }


  return (
    <div className="product-card">
      <div className = "image-in-card">
        <img src={props.image}/>
      </div>
      <h3>{props.name}</h3>
      <h4>{props.price}</h4>
      <QuantityCounter increaseQuantity={handleIncreaseQuantity} decreaseQuantity={handleDecreaseQuantity} quantity={props.quantity}/>
      <button className="submit-button" style={{backgroundColor:"red"}} onClick={handleRemoveFromCart}>Remove</button>
      
      
    </div>
  );
}

export default ItemInCartCard;
