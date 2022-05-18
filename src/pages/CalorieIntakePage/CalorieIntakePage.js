import React, { useState } from "react";

import { withStyles, makeStyles } from "@material-ui/core/styles";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import Paper from "@material-ui/core/Paper";
import "./CalorieIntakePage.css";
import FoodIntakeItem from "../../components/FoodIntakeItem/FoodIntakeItem";
import { Link, useParams } from "react-router-dom";

const CalorieIntakePage = () => {
  const { date } = useParams();
  return (
    <>
      {date !== " " ? (
        <>
          <div className="calorieIntake__head__container">
            <div className="calorieIntake__head">
              <div className="calorieIntake__head__top-left">
                Aprill 18 2022
              </div>
              <div className="calorieIntake__head__title">
                {" "}
                Calorie Calculation{" "}
              </div>
              <div className="calorieIntake__head__date "> {date}</div>
            </div>
          </div>

          <div className="calorieIntake">
            <div className="calorieIntake__body">
              <FoodIntakeItem></FoodIntakeItem>

              <Link to="/calorieIntakeResultPage">
                <div className="calorieIntake__body__button">Next</div>
              </Link>
            </div>
          </div>
        </>
      ) : (
        <>
          {" "}
          <div className="calorieIntake__head__container">
            <div className="calorieIntake__head">
              <div className="calorieIntake__head__top-left">
                Aprill 18 2022
              </div>
              <div className="calorieIntake__head__title">
                {" "}
                Calorie Calculation{" "}
              </div>
              <div className="calorieIntake__head__date "> Aprill 18 2022</div>
            </div>
          </div>
          <div className="calorieIntake">
            <div className="calorieIntake__body">
              <FoodIntakeItem></FoodIntakeItem>

              <Link to="/calorieIntakeResultPage">
                <div className="calorieIntake__body__button">Next</div>
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default CalorieIntakePage;
