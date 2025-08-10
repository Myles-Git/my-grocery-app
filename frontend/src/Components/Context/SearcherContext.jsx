import React, { Children } from "react";
import {useState, createContext} from "react";

export const SearcherContext = createContext();

export function SearcherProvider ({children}){

    const [isSearcherOn, setSearcherState] = useState(false);
    const [productToSearch, setProductToSearch] = useState("");

    function setSearcherOn(){
        setSearcherState(true);
    }

    function setSearcherOff(){
        setProductToSearch("");
        setSearcherState(false);
    }

    function setProductNameToSearch(productName){
        setProductToSearch(productName);
    }

    return(
        <SearcherContext.Provider value={{isSearcherOn, productToSearch, setSearcherOff, setSearcherOn, setProductNameToSearch}}>
            {children}
        </SearcherContext.Provider>
    )

}