
import {query} from "../src/db/index.js";
import bcrypt from "bcrypt";

export const getAllUsersName = async (req, res)=> {
    try{
        const result = await query("SELECT name FROM users");
        res.json(result.rows);
    }
    catch(err){
        console.error("error: ", err.stack);
    }
}

export const addNewUser = async (req, res)=> {
    try{
        const {username, name, surname, date, mail, city, zip, telephone, password} = req.body;
        const usernameAlreadyUsed = await query("SELECT * FROM users WHERE username = $1", [username]);
        if(usernameAlreadyUsed.rows.length === 0){
            const hashedPassword = await bcrypt.hash(password, 10);
            const insertNewUserQuery = `INSERT INTO users (username, name, surname, date, email, city, zip, telephone, password) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)`;
            const values = [username, name, surname, date, mail, city, zip, telephone, hashedPassword]
            const result = await query(insertNewUserQuery, values)
            res.status(201).json({mesagge: "User successfully registered"})
        }
        else res.status(409).json({error: "Username already exists"})  
    }
    catch(err){
        console.error("error: ", err.stack);
        res.status(500).json({message:"error during registration"})
    }
}

export const authenticateUser = async (req, res)=> {
    try{
        const {username, password} = req.body;
        const result = await query("SELECT * FROM users WHERE username = $1", [username]);
        if(result.rows.length > 0){
            const user = result.rows[0];
            const userHashedPassword =  user.password;
            const passwordMatch = bcrypt.compare(password, userHashedPassword);
            if(passwordMatch){
                const userID = user.id;
                const userData = await query("SELECT * FROM users WHERE id = $1", [userID]);
                res.status(200).json(userData.rows[0]);
            }
            else res.status(404).json({message: "Username or password incorrect."})
        }
        else res.status(404).json({message:"Username or password incorrect."})
    }
    catch(err){
        console.error(err.stack);
    }
}

export const updateUserData = async (req, res)=> {
    try{      
        const {id, name, surname, date, mail, city, zip, telephone, password, username} = req.body;
        const updateQuery = (`UPDATE users
                              SET 
                              name = $1,
                              surname = $2,
                              date = $3,
                              email = $4,
                              city = $5,
                              zip = $6, 
                              telephone = $7,
                              password = $8,
                              username = $9
                              WHERE id = $10`);
        const values = [name, surname, date, mail, city, zip, telephone, password, username, id]
        const result = await query(updateQuery, values)
        res.status(200).json({message:"Update successful"});  
    }
    catch(err){
        console.error(err.stack);
        res.status(500).json({err: "error during update"})
    }
}
