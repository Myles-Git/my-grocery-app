import React from "react";
import { UserContext } from "../Context/UserContext";
import { useContext, useEffect, useState } from "react";
import PreviousOrderCard from "../Card/PreviousOrderCard";
import UpdateUserData from "../Form/UpdateUserDataForm";

function UserDashboard(){

    const {loggedUserData} = useContext(UserContext);
    const [previousOrders, setPreviousOrders] = useState([]);
    
    useEffect(()=> {
        const fetchPreviousOrderData = async ()=> {
            try{
                const response = await fetch(`http://localhost:3000/orders/previous-orders-data?userID=${loggedUserData.id}`)
                if(response.ok){
                    const result = await response.json();
                    setPreviousOrders(result);
                }
                else throw new Error(`HTTP Error ${response.status}`);
            }
            catch(error){
                console.log("Error: ", error);
            }
        }
        fetchPreviousOrderData()}, []);

    function calculateTotal(){
        let sum = 0;
        previousOrders.map(order=> (
            sum += parseFloat(order.total_price)))
        return sum.toFixed(2) ;   
    }

    function calculateQuantity(){
        let sum = 0;
        previousOrders.map(order=> (
            sum += parseFloat(order.total_quantity)))
        return sum;   
    }

    return(
        <div className="user-dashboard">
            <div className="dashboard-data-container">
                <div className="dashboard-user-data">
                    <div>Name: {loggedUserData.name}</div>
                    <div>Surname: {loggedUserData.surname}</div>
                    <div>Username: {loggedUserData.username}</div>
                    <div>Birthdate: {loggedUserData.date.split('T')[0]}</div>
                    <div>E-Mail: {loggedUserData.mail}</div>
                    <div>City: {loggedUserData.city}</div>
                    <div>Zip: {loggedUserData.zip}</div>
                    <div>Telephone: {loggedUserData.telephone}</div>
                </div>
                <div className="update-user-data-container">
                    <UpdateUserData />
                </div>
                <div className="previous-orders-data-container">
                    <div className="previous-orders-list-title">Previous Orders</div>
                    <div className="previous-orders-info">
                        <div className="info-box-previous-orders">
                            <div>Orders Placed:</div>
                            <div>{previousOrders.length}</div>
                        </div>
                        <div className="info-box-previous-orders">
                            <div>Total:</div>
                            <div>{calculateTotal()}</div>
                        </div>
                        <div className="info-box-previous-orders">
                            <div>Ordered Products:</div>
                            <div>{calculateQuantity()}</div>
                        </div>
                    </div>
                </div>
                
            </div>
            <div className="dashboard-orders-container">
                <div className="previous-order-title">Orders History:</div>
                <div className="previous-orders-shower">
                    {
                        previousOrders.length >= 1 ? (
                            previousOrders.map(order=> (
                                <PreviousOrderCard
                                    key={order.id}
                                    orderID={order.id}
                                    orderDate={order.order_date.split('T')[0]}
                                    quantityOfProductsInOrder={order.total_quantity}
                                    orderPrice={order.total_price}
                                    productsList={order.items_in_order.map(item => (
                                        <div>{item}</div>
                                    ))}
                                />
                            ))
                        ):(
                            <div style={{color:"gray", fontSize:"20px"}}>No Orders Yet</div>
                        )
                    }
                    
                </div>
            </div>
        </div>
    )

}

export default UserDashboard;