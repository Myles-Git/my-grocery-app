import React from "react";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../Context/UserContext";

function AccountCreatorPage(){

    const navigate = useNavigate();
    const {setUserLoggedIn, loggedUserDataSetter} = useContext(UserContext);

    const [data, setData] = useState({
        name:"",
        surname:"",
        username:"",
        date:"",
        mail:"",
        city:"",
        zip:"",
        telephone:"",
        password:""
    });

    const sendDataToBackend = async () =>{
        const response = await fetch("http://localhost:3000/users/register-new-user", {
                                        method: "POST",
                                        headers:{"Content-Type":"application/json"},
                                        body: JSON.stringify(data)
                                        })
        if (!response.ok){
            alert("Username already used. Please use another username.")
            return false;
        }
        else return true;
    }
    
    async function getData(){
        try{
            const response = await fetch("http://localhost:3000/users/authenticate-user", {
                            method: "POST",
                            headers: {"Content-Type":"application/json"},
                            body: JSON.stringify({username: data.username, password: data.password})
                            })
            
            if(response.ok){
                const responseData = await response.json();
                loggedUserDataSetter(responseData)
                setUserLoggedIn()
            }
        }
        catch{
            console.log("error")           
        }   
    }    

    function handleNameChange(event){
        event.preventDefault();
        setData(data => ({...data, name: event.target.value}))
    }

    function handleSurnameChange(event){
        event.preventDefault();
        setData(data => ({...data, surname: event.target.value}))
    }

    function handleUsernameChange(event){
        event.preventDefault();
        setData(data => ({...data, username: event.target.value}))
    }

    function handleDateChange(event){
        event.preventDefault();
        setData(data => ({...data, date: event.target.value}))
    }

    function handleMailChange(event){
        event.preventDefault();
        setData(data => ({...data, mail: event.target.value}))
    }

    function handleCityChange(event){
        event.preventDefault();
        setData(data => ({...data, city: event.target.value}))
    }

    function handleZipChange(event){
        event.preventDefault();
        setData(data => ({...data, zip: event.target.value}))
    }

    function handleTelephoneChange(event){
        event.preventDefault();
        setData(data => ({...data, telephone: event.target.value}))
    }

    function handlePasswordChange(event){
        event.preventDefault();
        setData(data => ({...data, password: event.target.value}))
    }

    async function handleSubmit(e){
        e.preventDefault();
        try{
            const areDataValid = await sendDataToBackend();
            if(areDataValid){
                await getData();
                navigate("/dashboard")
            }                 
        }
        catch(error){
            console.error("error: ", error)
        }
    }
    
    return(
        <div className="register-container">
            <form action="" className="register-form">

                <div>
                    <input type="text" className="input-box" placeholder="name" value={data.name} onChange={handleNameChange}></input>
                </div>
                <div>
                    <input type="text" className="input-box" placeholder="surname"  value={data.surname} onChange={handleSurnameChange}></input>
                </div>
                <div>
                   <input type="text" className="input-box" placeholder="username"  value={data.username} onChange={handleUsernameChange}></input>
                </div>
                <div>
                   <input type="date" className="input-box" placeholder="date" value={data.date} onChange={handleDateChange}></input>
                </div>
                <div>
                    <input type="text" className="input-box" placeholder="e-mail"  value={data.mail} onChange={handleMailChange}></input>
                </div>
                <div>
                    <input type="text" className="input-box" placeholder="city"  value={data.city} onChange={handleCityChange}></input>
                </div>
                <div>
                     <input type="text" className="input-box" placeholder="zip" value={data.zip} onChange={handleZipChange}></input>
                </div>
                <div>
                    <input type="text" className="input-box" placeholder="telephone"  value={data.telephone} onChange={handleTelephoneChange}></input>
                </div>
                <div>
                    <input type="password" className="input-box" placeholder="password"  value={data.password} onChange={handlePasswordChange}></input>
                </div>
                <div>
                    <button type="submit" className="submit-button" onClick={handleSubmit}>Submit</button>
                </div>
                
            </form>
            
        </div>
    )

}

export default AccountCreatorPage;