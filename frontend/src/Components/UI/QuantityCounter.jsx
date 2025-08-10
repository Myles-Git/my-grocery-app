import React from "react";

function QuantityCounter(props){

    function increase(){
        props.increaseQuantity();
    }

    function decrease(){  
        props.decreaseQuantity();
    }

    return(
        <div className="quantity-counter">
            <button onClick={increase} style={{width: "30px"}}>
                +
            </button>
            <button onClick={decrease} style={{width: "30px"}}>
                -
            </button>
            <div style={{display: "flex", backgroundColor: "white", width: "30px", justifyContent: "center", border: "1px solid black", borderRadius: "5px"}}>
                {props.quantity}
            </div>
        </div>
    )
}

export default QuantityCounter;