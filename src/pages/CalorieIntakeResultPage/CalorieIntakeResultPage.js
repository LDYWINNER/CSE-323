import React, { useState } from "react";
import "./CalorieIntakeResultPage.css";
import FoodIntakeResultItem from "../../components/FoodIntakeResultItem/FoodIntakeItem";

const CalorieIntakeResultPage = () => {
  return (
    <>
      <div className="calorieIntake__head__container">
        <div className="calorieIntake__head">
          <div className="calorieIntake__head__top-left">Aprill 18 2022</div>
          <div className="calorieIntake__head__title">
            {" "}
            Calorie Calculation Result{" "}
          </div>
          <div className="calorieIntake__head__date "> Aprill 18 2022 </div>
        </div>
      </div>

      <div className="calorieIntake">
        <div className="calorieIntake__body">
          <FoodIntakeResultItem></FoodIntakeResultItem>
          <div className="calorieIntake__body__button">Submit</div>
        </div>
      </div>
    </>
  );
};

export default CalorieIntakeResultPage;
