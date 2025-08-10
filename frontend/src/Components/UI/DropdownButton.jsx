import React from "react";
import { useState, useRef } from "react";

function DropdownButton(props){

    const [isOpen, setOpen] = useState(false);
    const dropdownRef = useRef(null);
    
    const handleMouseEnter = () => {
        setOpen(true);
    }

    const handleMouseLeave = () => {
        setOpen(false);
    }

    const closeMenu = () => {
        setOpen(false);
    }

    return(
        <div ref={dropdownRef} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} className="dropdown-container">
            <button className="dropdown-toggle-button">{props.buttonName}</button>
            {isOpen && (
                <ul className="dropdown-menu"> 
                    <li onClick={closeMenu}>{props.linkOne}</li>
                    <li onClick={closeMenu}>{props.linkTwo}</li>
                    <li onClick={closeMenu}>{props.linkThree}</li>
                    <li onClick={closeMenu}>{props.linkFour}</li>
                    <li onClick={closeMenu}>{props.linkFive}</li>
                    <li onClick={closeMenu}>{props.linkSix}</li>
                </ul>)}
        
        </div>
        
    )
}

export default DropdownButton;