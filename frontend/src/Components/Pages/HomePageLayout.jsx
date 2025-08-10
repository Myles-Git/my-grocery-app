import React from "react";
import HeroContainer from "../Layout/HeroContainer";
import HomePageImages from "../Layout/HomepageImages";

function HomePageLayout() {
  return (
    <div className="home-page-layout">
      <HeroContainer />
      <HomePageImages />
    </div>
  );
}

export default HomePageLayout;