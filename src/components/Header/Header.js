import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <>
      <header className="header">
        <Link to="/">
          <div className="header__title">DAA</div>
        </Link>
      </header>
    </>
  );
};

export default Header;
