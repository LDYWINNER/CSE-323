import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <>
      <header className="header">
        <Link to="/" style={{ textDecoration: "none" }}>
          <div className="header__title">DAA</div>
        </Link>
        <div className="header_menu">
          <Link to="/setGoalPage">
            <button>Set Goal</button>
          </Link>
          <Link to="/alarmListPage">
            <button>Alarm</button>
          </Link>
          <Link to="/calendarViewPage">
            <button>Manage</button>
          </Link>
        </div>
      </header>
    </>
  );
};

export default Header;
