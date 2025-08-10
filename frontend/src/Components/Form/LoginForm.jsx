import React from "react";
import { useContext, useState } from "react";
import { UserContext } from "../Context/UserContext";

function LoginForm(){

    const {setUserLoggedIn, setLoggedUserData} = useContext(UserContext);
    
    const[loginData, setLoginData] = useState({
        username: "",
        password: ""
    });


    function handleUsernameChange(e){
        e.preventDefault()
        setLoginData(prevData => ({...loginData, username: e.target.value}))
    }

    function handlePasswordChange(e){
        e.preventDefault()
        setLoginData(prevData => ({...loginData, password: e.target.value}))
    }

    async function handleSubmit(e){
        e.preventDefault()
        try{
            const response = await fetch("http://localhost:3000/users/authenticate-user", {
                            method: "POST",
                            headers: {"Content-Type":"application/json"},
                            body: JSON.stringify(loginData)
                            })
            
            if(response.ok){
                const responseData = await response.json();
                setLoggedUserData(responseData)
                setUserLoggedIn()
            }
            else{
                alert("Incorrect username or password.")
                setLoginData({username: "", password: ""});
            }

        }
        catch(error){
            console.log("error:", error)           
        }   
    }

    return(
        <div className="login-form-container">
            <form className="login-form">
                <h1 style={{fontWeight:"bold"}}>Log In</h1>
                <div>
                    <input type="text" className="input-box" value={loginData.username} onChange={handleUsernameChange} placeholder="username"/>
                </div>
                <div>
                    <input type="password" className="input-box" value={loginData.password} onChange={handlePasswordChange} placeholder="password"/>
                </div>
                <button type="submit" onClick={handleSubmit} className="submit-button">Log In</button>
            </form>
        </div>
    )

}

export default LoginForm;