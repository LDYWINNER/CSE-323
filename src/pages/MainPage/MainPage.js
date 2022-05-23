import React from "react";
import "./MainPage.css";

const MainPage = () => {
  return (
    <>
      <main className="main">
        <p>Have you gained weight during the COVID?</p>
        <p>Use our web to efficiently manage your diet!</p>
        <p>Follow the instructions to begin your management</p>
        <div className="main-instructions">
          <div className="instruction">
            Click the Set Goal button on the header to set goals to start your
            diet management
          </div>
          <div
            className="instruction"
            id="inst2"
            style={{ alignSelf: "start" }}
          >
            Click the Alarm button to set and manage alarms
          </div>
          <div className="instruction">
            Click the Manage button to view nutrients records and add nutrients
          </div>
        </div>
      </main>
    </>
  );
};

export default MainPage;
