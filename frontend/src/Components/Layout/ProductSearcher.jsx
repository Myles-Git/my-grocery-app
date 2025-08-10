import React, { useState } from "react";
import { useContext } from "react";
import { SearcherContext } from "../Context/SearcherContext";

function ProductSearcher(){

    const {setSearcherOff, setSearcherOn, setProductNameToSearch} = useContext(SearcherContext);
    const [inputValue, setInputValue] = useState("");

    function handleSearch(e){
        e.preventDefault();
        setSearcherOn();
        setProductNameToSearch(inputValue);
        console.log("in handleSearch", inputValue)
    }


    function handleClearSearch(e){
        e.preventDefault();
        setSearcherOff();
        setInputValue("");
        setProductNameToSearch("");
    }

    function handleInputChange(e){
        setInputValue(e.target.value)
    }

    return(
        <div className="product-searcher-container">
            <div className="product-searcher-form-container">
                <form className="product-searcher-form">
                    <input type="text" value={inputValue} onChange={handleInputChange} placeholder="search product" style={{borderRadius:"10px", width:"200px", height:"30px"}}></input>
                    <button type="submit" onClick={handleSearch} className="submit-button" style={{borderRadius:"10px", width:"100px", height:"40px"}}>Search</button>
                    <button type="submit" onClick={handleClearSearch} className="submit-button" style={{borderRadius:"10px", width:"100px", height:"40px", backgroundColor:"red"}}>Clear Search</button>
                </form>
            </div>
        </div>
    )

}

export default ProductSearcher;