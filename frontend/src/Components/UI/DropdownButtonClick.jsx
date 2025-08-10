import React from "react";
import { useState, useEffect, useRef, useContext } from "react";
import { SortingContext } from "../Context/SortingContext";

function DropdownButtonClick(props){

    const [isOpen, setOpen] = useState(false);
    const dropdownRef = useRef(null);
    const {toggleAZSorting, togglePriceSorting} = useContext(SortingContext);
    
    const toggle = () => {
        setOpen(prev => !prev)
    };

    useEffect(() => {
        function handleClickOutside(event){
            if(dropdownRef.current && !dropdownRef.current.contains(event.target))
            {
                setOpen(false);
            }
        }
        if(isOpen){
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        }
    }, [isOpen]);

    function toggleAZSortingAndClose(){
        toggleAZSorting()
        setOpen(false)
    }

    function togglePriceSortingAndClose(){
        togglePriceSorting()
        setOpen(false)
    }

    return(
        <div ref={dropdownRef} className="dropdown-click-container">
            <button onClick={toggle} className="dropdown-toggle-button">{props.buttonName}</button>
            {isOpen && (
                <ul className="dropdown-click-menu"> 
                    <li><button className="sort-button" onClick={toggleAZSortingAndClose}>{props.nameOne}</button></li>
                    <li><button className="sort-button" onClick={togglePriceSortingAndClose}>{props.nameTwo}</button></li>
                </ul>)}
        
        </div>
        
    )
}

export default DropdownButtonClick;