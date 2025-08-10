import React from "react";
import { Link } from "react-router-dom";
const homeImageStyle = {borderRadius: "15px", width: "600px", height: "400px"}

function HomePageImages() {
  return (
    <div className="home-image-container">
      <div className="image-with-title-container">
          <Link to="/my-grocery-card"><img src="/img-3.jpg" style={homeImageStyle}/></Link>   
      </div>
      <div className="image-with-title-container">
          <Link to="/my-grocery-quality"><img src="/img-2.jpg" style={homeImageStyle}/></Link>
          <div className="text">Quality</div>
      </div>
      <div className="image-with-title-container">
          <Link to="/my-grocery-bonus"><img src="/img-4.png" style={homeImageStyle}/></Link>    
      </div>
    </div>
  );
}

export default HomePageImages;