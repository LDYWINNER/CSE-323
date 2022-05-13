import React, { useState } from "react";

import "./CalorieIntakePage.css";

const CalorieIntakePage = () => {
  const [foodDate, setFoodDate] = useState([
    { name: "Ramen", amount: 0, calorie: 0, fat: 0, carbs: 0, protein: 0 },
    { name: "apple", amount: 0, calorie: 0, fat: 0, carbs: 0, protein: 0 },
  ]);
  return (
    <>
      <div className="calorieIntake__head__container">
        <div className="calorieIntake__head">
          <div className="calorieIntake__head__top-left">Aprill 18 2022</div>
          <div className="calorieIntake__head__title">
            {" "}
            Calorie Calculation{" "}
          </div>
          <div className="calorieIntake__head__date "> Aprill 18 2022 </div>
        </div>
      </div>

      <div className="calorieIntake">
        <div className="calorieIntake__body">
          contain
          <div className="calorieIntake__body__button">Next</div>
        </div>
      </div>
    </>
  );
};

export default CalorieIntakePage;
