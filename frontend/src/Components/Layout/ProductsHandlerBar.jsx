import React from "react";
import ProductSearcher from "./ProductSearcher";
import { useCart } from "../Context/CartContext";
import DropdownButtonClick from "../UI/DropdownButtonClick";

function ProductsHandlerBar(){

const {getTotal, getTotalQuantity} = useCart();

    return(
        <div className="products-handler-bar-container">
            <div className="cart-info-box" style={{height:"30px", border:"2px solid green"}}>Total: {getTotal()}</div>
            <div className="cart-info-box" style={{height:"30px", border:"2px solid green"}}>Items In Cart: {getTotalQuantity()}</div>
            <ProductSearcher />
            <DropdownButtonClick
                buttonName="Sort By"
                nameOne="AZ"
                nameTwo="Price"
            />
        </div>
    )

}

export default ProductsHandlerBar;