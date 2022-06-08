import React from "react";
import "./MainPage.css";
import profileWHL from "../../images/profileWHL.jpg";
import profileLDY from "../../images/profileLDY.jpg";
const MainPage = () => {
  return (
    <>
      <main className="main">
        <h1>About Us</h1>
        <div>
          <p>Have you gained weight during the COVID?</p>
          <p>Use our web to efficiently manage your diet!</p>
          <p>Follow the instructions to begin your management</p>
        </div>
        <div className="main-instructions">
          <div className="instruction">
            Click the Set Goal button on the header to set goals to start your
            diet management
          </div>
          <div className="instruction">
            Click the Alarm button to set and manage alarms
          </div>
          <div className="instruction">
            Click the Manage button to view nutrients records and add nutrients
          </div>
        </div>
        <h2>Our Team</h2>
        <div className="row">
          <div className="column">
            <div className="card">
              <img src={profileWHL} alt="Woohyung Lee" />
              <div className="container">
                <h4>Woohyung Lee</h4>
                <p className="title">Developer</p>
                <p>Some text that describes me </p>
                <a href="https://github.com/TREEANA">
                  <p>
                    <button className="github-button">Github</button>
                  </p>
                </a>
              </div>
            </div>
          </div>

          <div className="column">
            <div className="card">
              <img src="/w3images/team2.jpg" alt="Seungjun Chae" />
              <div className="container">
                <h4>Seungjun Chae</h4>
                <p className="title">Developer</p>
                <p>Some text that describes me </p>
                <a href="https://github.com/sjchae416">
                  <p>
                    <button className="github-button">Github</button>
                  </p>
                </a>
              </div>
            </div>
          </div>

          <div className="column">
            <div className="card">
              <img src={profileLDY} alt="Dongyoon Lee" />
              <div className="container">
                <h4>Dongyoon Lee</h4>
                <p className="title">Developer</p>
                <p>Some text that describes me </p>
                <a href="https://github.com/LDYWINNER">
                  <p>
                    <button className="github-button">Github</button>
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default MainPage;
