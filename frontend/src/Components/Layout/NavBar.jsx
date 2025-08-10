import React, { useContext } from "react";
import NavBarButton from "../UI/NavBarButton";
import { Link, useNavigate } from "react-router-dom";
import DropdownButton from "../UI/DropdownButton";
import { UserContext } from "../Context/UserContext";

function NavBar() {

  const {isUserLogged, setUserLoggedOut, setLoggedUserData, loggedUserData} = useContext(UserContext);
  const navigate = useNavigate();

  function handleLogout(){
    setLoggedUserData([]);
    setUserLoggedOut();
    navigate("/")

  }

  function handleNavigateToDashboard(){
    navigate("/dashboard")
  }

  return (
    <div className="nav-bar-container">
      <div className="nav-bar-left">
        <Link to="/">
          <img src="/logo-my-grocery.png" style={{width: "50px"}}></img>
        </Link>
        <NavBarButton NavBarButtonName="Products" path="/all-products"/>
        <NavBarButton NavBarButtonName="Grocery-Card" path="/my-grocery-card"/>
        <NavBarButton NavBarButtonName="About Us" path="/about-us"/>
      </div>
      <div className="nav-bar-right">
        {isUserLogged ? (
          <div><DropdownButton 
                buttonName={loggedUserData.username}
                linkOne={<button onClick={handleNavigateToDashboard}>Dashboard</button>}
                linkTwo={<button onClick={handleLogout}>Log Out</button>}
                />
          </div>
        )
        :
        (
          <Link to="/login">
            <img src="/login-icon.svg" style={{width: "40px", borderRadius: "50%", margin: "20px"}}></img>
          </Link>
        )
      }
        
        <Link to="/cart">
          <img src="/cart-icon.svg" style={{width: "40px", margin: "20px"}}></img>
        </Link>
      </div>
    </div>

  );
}

export default NavBar;
