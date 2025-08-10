import React from "react";
import { useNavigate } from "react-router-dom";

function NavBarButton(props) {

  const navigate = useNavigate();

  return <button onClick={() => navigate(props.path)}>{props.NavBarButtonName}</button>;
}

export default NavBarButton;
