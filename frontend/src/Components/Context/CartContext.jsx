import React, { Children } from "react";
import { useState, useContext, createContext } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({children}) => {
        
        const [itemsInCart, setItemsInCart] = useState([]);

        const clearCart = ()=> {
            setItemsInCart((prevItems)=> [])
        }

        const addToCart = (itemToAdd)=> {
            const itemAlreadyInCart = itemsInCart.find(item => (item.id === itemToAdd.id));
            if(itemAlreadyInCart === undefined) setItemsInCart((prevItems)=> [...prevItems, itemToAdd]);
            else updateItemQuantity((itemToAdd.quantity + itemAlreadyInCart.quantity), itemToAdd);
            
        };

        const removeFromCart = (itemToRemove)=>{
            setItemsInCart((prevItems)=> prevItems.filter((item)=> item.id !== itemToRemove.id));
        }

        const updateItemQuantity = (quantity, itemToUpdate)=> {
            setItemsInCart(prevItems => {
                return prevItems.map(item => {
                    if(item.id === itemToUpdate.id){
                        return {...item, quantity: quantity}
                    }
                    else return item
                })
            })
        }

        const getTotal = ()=> {
            let total = 0;
            itemsInCart.forEach(item => {
                if(item.quantity <= 1) total += Number(item.price);
                else(total += (Number(item.price) * item.quantity));         
            })
            return total.toFixed(2);
        }

        const getTotalQuantity = ()=> {
            let totalQuantity = 0;
            itemsInCart.forEach(item => {
                totalQuantity += (Number(item.quantity));         
            })
            return totalQuantity;
        }

        return (
            <CartContext.Provider value = {{itemsInCart, addToCart, removeFromCart, updateItemQuantity, getTotal, getTotalQuantity, clearCart}}>
                {children}
            </CartContext.Provider>
        )

}


export default CartProvider;