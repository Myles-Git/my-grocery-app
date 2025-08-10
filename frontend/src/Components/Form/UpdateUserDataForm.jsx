import React, { useContext, useState } from "react";
import { UserContext } from "../Context/UserContext";

function UpdateUserData(){

    const {loggedUserData, loggedUserDataSetter} = useContext(UserContext);

    const [data, setData] = useState({
        name: "",
        surname: "",
        date: loggedUserData.date,
        mail: loggedUserData.mail,
        city: "",
        zip: "",
        telephone: "",
        password: "",
        username: loggedUserData.username,
        id: loggedUserData.id
    });

    const sendDataToBackend = async () =>{
        try{
            if(data.name === "") data.name = loggedUserData.name;
            if(data.surname === "") data.surname = loggedUserData.surname;
            if(data.city === "") data.city = loggedUserData.city;
            if(data.zip === "") data.zip = loggedUserData.zip;
            if(data.telephone === "") data.telephone = loggedUserData.telephone;
            if(data.password === "") data.password = loggedUserData.password;
            
            const response = await fetch("http://localhost:3000/users/update-user-data", {
                                            method: "PUT",
                                            headers:{"Content-Type":"application/json"},
                                            body: JSON.stringify(data)
                                            });

            
            if(!response.ok) throw new Error(`Server error: ${response.status}`);
            else {
                loggedUserDataSetter(data);
                setData({...data, name:"", 
                                  surname:"",
                                  city:"",
                                  zip:"",
                                  telephone:"",
                                  password:""
                        });
            }
        }
        catch(error){
            console.log("Error: ", error);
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

    function handleSubmit(e){
        e.preventDefault();
        sendDataToBackend();
    }

    return(
        <div className="update-container" >
            <div style={{fontWeight:"bold"}}>Update Your Data Here</div>
            <form action="" className="update-form">

                <div>
                    <input type="text" className="input-box" placeholder="name" value={data.name} onChange={handleNameChange}></input>
                </div>
                <div>
                    <input type="text" className="input-box" placeholder="surname" value={data.surname} onChange={handleSurnameChange}></input>
                </div>
                <div>
                    <input type="text" className="input-box" placeholder="city" value={data.city} onChange={handleCityChange}></input>
                </div>
                <div>
                     <input type="text" className="input-box" placeholder="zip" value={data.zip} onChange={handleZipChange}></input>
                </div>
                <div>
                    <input type="text" className="input-box" placeholder="telephone" value={data.telephone} onChange={handleTelephoneChange}></input>
                </div>
                <div>
                    <input type="password" className="input-box" placeholder="password" value={data.password} onChange={handlePasswordChange}></input>
                </div>
                <div>
                    <button type="submit" className="submit-button" onClick={handleSubmit} style={{height:"40px"}}>Submit</button>
                </div>
                
            </form>
            
        </div>
    )

}

export default UpdateUserData;