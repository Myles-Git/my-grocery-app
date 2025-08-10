import React from "react";

function PreviousOrderCard(props){

    return(
        <div className="previous-order-card-container">
            <div className="previous-order-card-title">Order # {props.orderID}</div>
            <div>Date: {props.orderDate}</div>
            <div>Products In Order: {props.quantityOfProductsInOrder}</div>
            <div>Total: {props.orderPrice}</div>
            <div className="previous-order-card-list-container">
                <div className="previous-order-card-list-title"><div>Products In Order:</div></div>
                <div className="previous-order-card-list">{props.productsList}</div>
            </div>
        </div>
    )

}

export default PreviousOrderCard;