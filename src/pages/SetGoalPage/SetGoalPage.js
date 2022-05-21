import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./SetGoalPage.css";

const SetGoalPage = ({ data, setData }) => {
  const [page, setPage] = useState(0);
  const [yy, setYy] = useState(0);
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [checkbox, setCheckBox] = useState(false);

  const [result, setResult] = useState({
    age: -1,
    Gender: -1,
    height: -1,
    currentweight: -1,
    goalweight: -1,
    recommendCalories: 1800,
    recommendFat: 60,
    recommendCarbs: 100,
    recommendProtein: 100,
  });

  const [maintainResult, setMaintainResult] = useState({
    age: -1,
    Gender: -1,
    height: -1,
    currentweight: -1,
    goalweight: -1,
    recommendCalories: 1800,
    recommendFat: 60,
    recommendCarbs: 100,
    recommendProtein: 100,
  });
  const getsumbit = () => {
    setData({
      ...data,
      userData: result,
    });
  };
  const getnext = () => {
    let newage = 2022 - yy + 1;
    let newrecommendCalories = Math.round(
      66 + 13.8 * weight + 5 * height - 6.8 * newage
    );
    let newrecommendProtein = Math.round((newrecommendCalories * 0.2) / 4);
    let newrecommendCarbs = Math.round((newrecommendCalories * 0.5) / 4);
    let newrecommendFat = Math.round((newrecommendCalories * 0.3) / 9);
    let userData = {
      age: newage,
      Gender: -1,
      height: height,
      currentweight: weight,
      goalweight: -1,
      recommendCalories: newrecommendCalories,
      recommendFat: newrecommendFat,
      recommendCarbs: newrecommendCarbs,
      recommendProtein: newrecommendProtein,
    };

    newrecommendCalories = Math.round(
      66 + 13.8 * weight + 5 * height - 6.8 * newage + 100
    );
    newrecommendProtein = Math.round((newrecommendCalories * 0.2) / 4);
    newrecommendCarbs = Math.round((newrecommendCalories * 0.5) / 4);
    newrecommendFat = Math.round((newrecommendCalories * 0.3) / 9);
    let maintainData = {
      age: newage,
      Gender: -1,
      height: height,
      currentweight: weight,
      goalweight: -1,
      recommendCalories: newrecommendCalories,
      recommendFat: newrecommendFat,
      recommendCarbs: newrecommendCarbs,
      recommendProtein: newrecommendProtein,
    };

    console.log(userData);
    setResult(userData);
    setMaintainResult(maintainData);
    setPage(1);
  };

  return (
    <>
      {page === 0 ? (
        <>
          {" "}
          <div className="setgoalpage__whole">
            {" "}
            <div class="setgoalpage__container">
              <form>
                <h2>User Info</h2>
                <div class="setgoalpage__row">
                  <div class="setgoalpage__col-half">
                    <h4>Date of Birth</h4>
                    <div class="setgoalpage__input-group">
                      <div class="setgoalpage__col-third">
                        <input type="number" placeholder="DD" />
                      </div>
                      <div class="setgoalpage__col-third">
                        <input type="number" placeholder="MM" />
                      </div>
                      <div class="setgoalpage__col-third">
                        <input
                          type="number"
                          placeholder="YYYY"
                          onChange={(event) => {
                            setYy(event.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div class="setgoalpage__col-half">
                    <h4>Gender</h4>
                    <div class="setgoalpage__input-group">
                      <input
                        id="gender-male"
                        type="radio"
                        name="gender"
                        value="male"
                      />
                      <label for="gender-male">Male</label>
                      <input
                        id="gender-female"
                        type="radio"
                        name="gender"
                        value="female"
                      />
                      <label for="gender-female">Female</label>
                    </div>
                  </div>
                </div>
                <div>
                  <div class="setgoalpage__input-group">
                    <h4>Height</h4>
                    <input
                      type="number"
                      placeholder="Height(cm)"
                      value={height}
                      onChange={(event) => {
                        setHeight(event.target.value);
                      }}
                    />
                  </div>
                  <h4>Activity Level</h4>
                  <div class="setgoalpage__col-half">
                    <div class="setgoalpage__input-group">
                      <select>
                        <option>level1: little or no exercise</option>
                        <option>level2: Exercise 1 ~ 3 times a week</option>
                        <option>level3: Exercise 4 ~ 5 times a week</option>
                        <option>level4: Daily exercise</option>
                        <option>level5: Intense exercise almost daily</option>
                        <option>
                          level6: Highly intense exercise daily / Related job
                        </option>
                      </select>
                    </div>
                  </div>
                </div>

                <h2>Set Diet Management Goal</h2>
                <div class="setgoalpage__input-group">
                  <h4>Current Weight</h4>
                  <input
                    type="number"
                    placeholder="Current Weight(kg)"
                    value={weight}
                    onChange={(event) => {
                      setWeight(event.target.value);
                    }}
                  />
                </div>
                <div class="setgoalpage__input-group">
                  <h4>Goal Weight</h4>
                  <input type="number" placeholder="Goal Weight(kg)" />
                </div>
                <div class="setgoalpage__row">
                  <div class="setgoalpage__col-half">
                    <h4>Goal Achievement Period</h4>
                    <div class="setgoalpage__input-group">
                      <div class="setgoalpage__col-third">
                        <input type="number" placeholder="DD" />
                      </div>
                      <div class="setgoalpage__col-third">
                        <input type="number" placeholder="MM" />
                      </div>
                      <div class="setgoalpage__col-third">
                        <input type="number" placeholder="YYYY" />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="setgoalpage__row">
                  <h4>Terms and Conditions</h4>
                  <div class="setgoalpage__input-group">
                    <input
                      id="terms"
                      type="checkbox"
                      onClick={() => {
                        setCheckBox(!checkbox);
                      }}
                    />
                    <label for="terms">
                      I accept the terms and conditions for signing up to this
                      service, and hereby confirm I have read the privacy
                      policy.
                    </label>
                  </div>
                </div>
              </form>
              <div>
                {yy && weight && height && checkbox ? (
                  <button
                    className="setgoalpage__button"
                    onClick={() => {
                      getnext();
                    }}
                  >
                    Next
                  </button>
                ) : (
                  <button className="setgoalpage__button_disabled">Next</button>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="setgoalpage__whole">
            {" "}
            <div class="setgoalpage__container">
              <h2>Recommended Nurient intake </h2>

              <div class="setgoalpage__row">
                <h4> To maintain current Weight</h4>
              </div>

              <div className="calorieIntake__body__table__header">
                <div className="calorieIntake__body___table__header_item">
                  Unit
                </div>
                <div className="calorieIntake__body___table__header_item">
                  Calories{" "}
                </div>
                <div className="calorieIntake__body___table__header_item">
                  Fat
                </div>
                <div className="calorieIntake__body___table__header_item">
                  Carbs
                </div>
                <div className="calorieIntake__body___table__header_item">
                  Protein
                </div>
              </div>
              <div className="setgoalpage__result___table__item_container">
                <div className="calorieIntake__body__table_item">kcal</div>
                <div className="calorieIntake__body__table_item">
                  {maintainResult.recommendCalories}kcal
                </div>
                <div className="calorieIntake__body__table_item">
                  {maintainResult.recommendFat * 9}kcal
                </div>
                <div className="calorieIntake__body__table_item">
                  {maintainResult.recommendCarbs * 4}kcal
                </div>
                <div className="calorieIntake__body__table_item">
                  {maintainResult.recommendProtein * 4}kcal
                </div>
              </div>
              <div className="setgoalpage__result___table__item_container">
                <div className="calorieIntake__body__table_item">g</div>
                <div className="calorieIntake__body__table_item"></div>
                <div className="calorieIntake__body__table_item">
                  {maintainResult.recommendFat}g
                </div>
                <div className="calorieIntake__body__table_item">
                  {maintainResult.recommendCarbs}g
                </div>
                <div className="calorieIntake__body__table_item">
                  {" "}
                  {maintainResult.recommendProtein}g
                </div>
              </div>

              <div class="setgoalpage__row">
                <h4> To achiever your goal</h4>
              </div>

              <div className="calorieIntake__body__table__header">
                <div className="calorieIntake__body___table__header_item">
                  Unit
                </div>
                <div className="calorieIntake__body___table__header_item">
                  Calories{" "}
                </div>
                <div className="calorieIntake__body___table__header_item">
                  Fat
                </div>
                <div className="calorieIntake__body___table__header_item">
                  Carbs
                </div>
                <div className="calorieIntake__body___table__header_item">
                  Protein
                </div>
              </div>
              <div className="setgoalpage__result___table__item_container">
                <div className="calorieIntake__body__table_item">kcal</div>
                <div className="calorieIntake__body__table_item">
                  {result.recommendCalories}kcal
                </div>
                <div className="calorieIntake__body__table_item">
                  {result.recommendFat * 9}kcal
                </div>
                <div className="calorieIntake__body__table_item">
                  {result.recommendCarbs * 4}kcal
                </div>
                <div className="calorieIntake__body__table_item">
                  {result.recommendProtein * 4}kcal
                </div>
              </div>
              <div className="setgoalpage__result___table__item_container">
                <div className="calorieIntake__body__table_item">g</div>
                <div className="calorieIntake__body__table_item"></div>
                <div className="calorieIntake__body__table_item">
                  {result.recommendFat}g
                </div>
                <div className="calorieIntake__body__table_item">
                  {result.recommendCarbs}g
                </div>
                <div className="calorieIntake__body__table_item">
                  {" "}
                  {result.recommendProtein}g
                </div>
              </div>

              <div>
                <Link to="/calendarViewPage">
                  <button
                    className="setgoalpage__button"
                    onClick={() => {
                      getsumbit();
                    }}
                  >
                    Submit
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SetGoalPage;
