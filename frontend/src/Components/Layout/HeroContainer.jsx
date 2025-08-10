import React from "react";

function HeroContainer() {
  return (
    <div className="hero-container">
      <div>
        <h1 style={{fontSize:"60px"}}>MyGrocery</h1>
        <h2>High quality, great savings, for your table.</h2>
      </div>
      ,
      <div>
        <img
          src="img-1.jpg"
          style={{ borderRadius: "15px" }}
        />
      </div>
    </div>
  );
}

export default HeroContainer;