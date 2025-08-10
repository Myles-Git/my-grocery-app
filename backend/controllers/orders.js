import {query} from "../src/db/index.js";

export const addNewOrder = async (req, res)=> {
    try{
        const {clientID, orderDate, totalPrice, totalQuantity, itemsInOrder} = req.body;
        const insertNewOrderQuery = `INSERT INTO orders (client_id, order_date, total_price, total_quantity, items_in_order) VALUES($1, $2, $3, $4, $5)`;
        const values = [clientID, orderDate, totalPrice, totalQuantity, itemsInOrder]
        const result = await query(insertNewOrderQuery, values)
        res.status(201).json({message: "Order created"})
    }
    catch(err){
        console.error("Error during order creation", err.stack)
        res.status(500).json({error:"Error during order creation"})
    }
}

export const getPreviousOrdersData = async (req, res)=> {
    try{
        const userID = req.query.userID;
        const result = await query("SELECT * FROM orders WHERE client_id = $1", [userID]);
        res.status(200).json(result.rows)
    }
    catch(err){
        console.error("Error during getting previous orders", err.stack)
        res.status(500).json({error:"Error during getting previous orders"})
    }
}