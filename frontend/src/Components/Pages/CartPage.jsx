import React from "react";
import { useCart } from "../Context/CartContext";
import ItemInCartCard from "../Card/ItemInCartCard";
import { UserContext } from "../Context/UserContext";
import { useContext } from "react";


function CartPage(){

    const {itemsInCart, getTotal, getTotalQuantity, clearCart} = useCart();
    const {isUserLogged, loggedUserData} = useContext(UserContext);
    
    
    function handleCheckout(){
        if(itemsInCart.length >= 1){
            const orderDate = new Date();
            let itemsInOrder = []
            itemsInCart.forEach((item)=> itemsInOrder.push(item.quantity + "   " + item.name))

            const orderData = {
                clientID : loggedUserData.id,
                orderDate : orderDate.toISOString().split("T")[0],
                totalPrice : getTotal(),
                totalQuantity : getTotalQuantity(),
                itemsInOrder : itemsInOrder
            }

            fetch("http://localhost:3000/orders/add-new-order",{
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(orderData)    
            })
            .then(response => {
                if(!response.ok) throw new Error(`Error. status: ${response.status}`)
                return response.json()
            })
            .then(data => {
                clearCart();
                alert("Order Completed!")
            })
            .catch(error=> console.error("Error during order: ", error))
            
        }
        else alert("The cart is empty. To order please add products to the cart.")
    }

    return(
        <div className="cart-view">
            {itemsInCart.length != 0 ? (
                <div className="items-in-cart">
                {itemsInCart.map((product) => (console.log(itemsInCart),
                <ItemInCartCard
                key={product.id}
                item={product}
                image={product.image}
                name={product.name}
                price={product.price}
                quantity={product.quantity}
                />
                ))}
            </div>
            ):(
            <div className="cart-empty-text">The Cart Is Empty</div>
            )
            }
            
            <div className="cart-info">
                <div className="cart-info-box">Total: {getTotal()}</div>
                <div className="cart-info-box">Quantity: {getTotalQuantity()}</div>
                {isUserLogged ? (
                    <button className="cart-info-box" onClick={handleCheckout}>Order</button>
                ):(
                    <div>Log In To Order</div>
                )}
                
            </div>
        
        </div>
    )

}

export default CartPage;