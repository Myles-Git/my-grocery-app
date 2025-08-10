import {query} from "../src/db/index.js";

export const getAllProducts = async (req, resp) => {
    try{
        const result = await query("SELECT * FROM products");
        resp.json(result.rows);
    }
    catch(err){
        console.log("error: ", err.stack);
    }
}

export const meatProducts = async (req, resp) => {
    try{
        const result = await query("SELECT * FROM products WHERE product_category = 'Meat'");
        resp.status(200).json(result.rows);
    }
    catch(err){
        console.log("error: ", err.stack);
        resp.status(500).json({error: "Server internal error"})
    }
}

export const fishProducts = async (req, resp) => {
    try{
        const result = await query("SELECT * FROM products WHERE product_category = 'Fish'");
       resp.status(200).json(result.rows);
    }
    catch(err){
        console.log("error: ", err.stack);
        resp.status(500).json({error: "Server internal error"})
    }
}

export const vegetablesProducts = async (req, resp) => {
    try{
        const result = await query("SELECT * FROM products WHERE product_category = 'Vegetables'");
        resp.status(200).json(result.rows);
    }
    catch(err){
        console.log("error: ", err.stack);
        resp.status(500).json({error: "Server internal error"})
    }
}

export const fruitProducts = async (req, resp) => {
    try{
        const result = await query("SELECT * FROM products WHERE product_category = 'Fruits'");
        resp.status(200).json(result.rows);
    }
    catch(err){
        console.log("error: ", err.stack);
        resp.status(500).json({error: "Server internal error"})
    }
}

export const pastaProducts = async (req, resp) => {
    try{
        const result = await query("SELECT * FROM products WHERE product_category = 'Pasta'");
        resp.status(200).json(result.rows);
    }
    catch(err){
        console.log("error: ", err.stack);
        resp.status(500).json({error: "Server internal error"})
    }
}