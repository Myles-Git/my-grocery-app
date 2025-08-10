import React from "react";
import { useState, createContext } from "react";

export const UserContext = createContext();

export function UserProvider({children}){

    const [isUserLogged, setUserLogged] = useState(false);
    const [loggedUserData, setLoggedUserData] = useState([]);

    function setUserLoggedIn(){
        setUserLogged(true);
    }

    function setUserLoggedOut(){
        setUserLogged(false);
    }

    function loggedUserDataSetter(data){
        setLoggedUserData(data);
    }

    return(
        <UserContext.Provider value={{isUserLogged, setUserLoggedIn, setUserLoggedOut, setLoggedUserData, loggedUserDataSetter, loggedUserData}}>
            {children}
        </UserContext.Provider>
    )

}