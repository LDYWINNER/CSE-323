import React from "react";
import "./MainPage.css";
import profileWHL from "../../images/profileWHL.jpg";
import profileLDY from "../../images/profileLDY.jpg";
import profileSJH from "../../images/profileSJH.jpg";
import FAQ from "../../components/FAQ/FAQ";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
const MainPage = () => {
  const [isOpen0, setIsOpen0] = useState(false);
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  return (
    <>
      <main className="main">
        <div className="FAQpage__title">About DAA</div>
        <div className="FAQ">
          <div
            className="FAQ__header"
            onClick={() => {
              setIsOpen0(!isOpen0);
            }}
          >
            <div>Guide</div>
          </div>
          <div className={isOpen0 ? "faq__box" : "faq__box faq__box--close"}>
            <div className="faq__question">
              <ul>
                <li>
                  Click the Set Goal button on the header to set goals to start
                  your diet management
                </li>
                <li>Click the Alarm button to set and manage alarms</li>
                <li>
                  Click the Manage button to view nutrients records and add
                  nutrients
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="FAQ">
          <div
            className="FAQ__header"
            onClick={() => {
              setIsOpen1(!isOpen1);
            }}
          >
            <div>Problem</div>
          </div>
          <div className={isOpen1 ? "faq__box" : "faq__box faq__box--close"}>
            <div className="faq__question">
              {" "}
              During the COVID-19 crisis, the number of people who suddenly
              gained weight increased. According to the situation, they exercise
              or diet in order to lose weight. However, their diet management
              does not always lead to success. There are some reasons for their
              failure. For instance, it is difficult for modern people to diet
              in their busy daily lives. In addition, a considerable number of
              people are just too lazy to manage themselves continuously. There
              are already several existing websites on the market, but our
              website focuses on the basic but essential functions so that the
              users can only focus on managing their diet. Additionally, if a
              user inputs the name of the food without its calorie or nutrient
              information, our website will automatically search and display it
              from the database to the user with the numerical values. Thus,
              users have no need to search and input it tediously. Our team
              initially set the target users as busy modern people but changed
              them into those who want to manage their diet after gaining sudden
              weight during the COVID-19 pandemic. Moreover, we aim to help
              people manage their diet from the perspective of a person who
              wants to manage their diet in order to have a healthier body.
            </div>
          </div>
        </div>

        <div className="FAQ">
          <div
            className="FAQ__header"
            onClick={() => {
              setIsOpen2(!isOpen2);
            }}
          >
            <div>Target Users</div>
          </div>
          <div className={isOpen2 ? "faq__box" : "faq__box faq__box--close"}>
            <div className="faq__question">
              {" "}
              We are planning to target people who gained weight during the
              Covid 19 crisis due to a lack of activities. To be specific, those
              who are having a hard time managing their diet consistently by
              themselves. They lack technical support during their diet, so our
              website will be their “coach” to help record and manage what they
              ate. Through this, they will be able to track their process
              comfortably.
            </div>
          </div>
        </div>
        <div className="FAQ">
          <div
            className="FAQ__header"
            onClick={() => {
              setIsOpen3(!isOpen3);
            }}
          >
            <div>Solution</div>
          </div>
          <div className={isOpen3 ? "faq__box" : "faq__box faq__box--close"}>
            <div className="faq__question">
              {" "}
              We are planning to build a diet management website in order to
              cope with the problem. Users will be provided with a function to
              see and record the average calories and nutrients they ingested
              when they enter the food they ate. Weight will be also recorded to
              calculate the BMR to view how much more or fewer calories and
              nutrients should be taken in the next meal. The graph view shows
              the long-term diet management process and various nutrients. We
              are expecting this service to help people manage their diet
              efficiently and achieve their goals of diet management.
            </div>
          </div>
        </div>
        <div className="FAQ">
          <div
            className="FAQ__header"
            onClick={() => {
              setIsOpen4(!isOpen4);
            }}
          >
            <div>Links to versions of project </div>
          </div>
          <div className={isOpen4 ? "faq__box" : "faq__box faq__box--close"}>
            <div className="faq__question">
              <ul>
                <li
                  onClick={() => {
                    location.href = "https://www.google.com/";
                  }}
                >
                  <Link to="/">Formative research report</Link>
                </li>
                <li
                  onClick={() => {
                    location.href = "https://www.google.com/";
                  }}
                >
                  {" "}
                  <Link to="/"> Paper prototype video </Link>{" "}
                </li>
                <li
                  onClick={() => {
                    location.href = "https://www.google.com/";
                  }}
                >
                  {" "}
                  <Link to="/"> Mid-fidelity prototype + video </Link>{" "}
                </li>
                <li
                  onClick={() => {
                    location.href = "https://www.google.com/";
                  }}
                >
                  <Link to="/"> Final presentation video </Link>{" "}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* <div>
          <h2>Have you gained weight during the COVID?</h2>
          <h2>Use our web to efficiently manage your diet!</h2>
          <h2>Follow the instructions below to begin your management</h2>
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
        </div> */}

        {/* <div className="explanation">
          <div className="problem">
            <h2>Problem</h2>
            <p>
              During the COVID-19 crisis, the number of people who suddenly
              gained weight increased. According to the situation, they exercise
              or diet in order to lose weight. However, their diet management
              does not always lead to success. There are some reasons for their
              failure. For instance, it is difficult for modern people to diet
              in their busy daily lives. In addition, a considerable number of
              people are just too lazy to manage themselves continuously. There
              are already several existing websites on the market, but our
              website focuses on the basic but essential functions so that the
              users can only focus on managing their diet. Additionally, if a
              user inputs the name of the food without its calorie or nutrient
              information, our website will automatically search and display it
              from the database to the user with the numerical values. Thus,
              users have no need to search and input it tediously. Our team
              initially set the target users as busy modern people but changed
              them into those who want to manage their diet after gaining sudden
              weight during the COVID-19 pandemic. Moreover, we aim to help
              people manage their diet from the perspective of a person who
              wants to manage their diet in order to have a healthier body.
            </p>
          </div>
          <div className="target-users">
            <h2>Target Users</h2>
            <p>
              We are planning to target people who gained weight during the
              Covid 19 crisis due to a lack of activities. To be specific, those
              who are having a hard time managing their diet consistently by
              themselves. They lack technical support during their diet, so our
              website will be their “coach” to help record and manage what they
              ate. Through this, they will be able to track their process
              comfortably.
            </p>
          </div>
          <div className="solution">
            <h2>Solution</h2>
            <p>
              We are planning to build a diet management website in order to
              cope with the problem. Users will be provided with a function to
              see and record the average calories and nutrients they ingested
              when they enter the food they ate. Weight will be also recorded to
              calculate the BMR to view how much more or fewer calories and
              nutrients should be taken in the next meal. The graph view shows
              the long-term diet management process and various nutrients. We
              are expecting this service to help people manage their diet
              efficiently and achieve their goals of diet management.
            </p>
          </div>
        </div> */}

        <div className="FAQpage__title2">About US</div>
        <div className="FAQpage__title3">Our Team</div>

        <div className="row">
          <div className="column">
            <div className="card">
              <img src={profileWHL} alt="Woohyung Lee" />
              <div className="container">
                <h4>Woohyung Lee</h4>
                <p className="title">Developer</p>
                <p className="profile-text">
                  Hello, I am Woohyung Lee, a Senior major in CS computer
                  science
                </p>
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
              <img src={profileSJH} alt="Seungjun Chae" />
              <div className="container">
                <h4>Seungjun Chae</h4>
                <p className="title">Developer</p>
                <p className="profile-text">
                  Hello, I am Seungjun Chae, a Junior major in CS computer science{" "}
                </p>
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
                <p className="profile-text">
                  Hello, I am Dongyoon Lee, a TSM sophomore minoring in CS
                </p>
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
