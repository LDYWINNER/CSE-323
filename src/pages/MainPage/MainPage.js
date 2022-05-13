import React from "react";
import { Link } from "react-router-dom";
import "./MainPage.css";

const MainPage = () => {
  return (
    <>
      <main className="main">
        {" "}
        <div className="main__list">
          <Link to="/calorieIntakePage">
            <div className="main__list__font"> Go to Calorie Intake Page</div>
          </Link>
          <Link to="/">
            <div className="main__list__font"> Go to Manage Page</div>
          </Link>
          <Link to="/">
            <div className="main__list__font"> Go to Alarm Page </div>
          </Link>
        </div>
      </main>
    </>
  );
};

export default MainPage;
