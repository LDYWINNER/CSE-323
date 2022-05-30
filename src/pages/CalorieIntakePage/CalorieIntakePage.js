import React, { useState } from "react";
import "./CalorieIntakePage.css";

import FoodIntakeResultItem from "../../components/FoodIntakeResultItem/FoodIntakeItem";
import { Link, useParams } from "react-router-dom";
import { MdAdd, MdRemove, MdDeleteOutline } from "react-icons/md";
import EditProfileModal from "../../modal/EditProfileModal";

// 0 일반 1 디테일 2

const CalorieIntakePage = ({ data, setData }) => {
  let now = new Date();
  const { date } = useParams();
  const [foodname, setFoodname] = useState("");
  const [foodtime, setFoodtime] = useState(
    now.getHours() + ":" + now.getMinutes()
  );
  const [foodamount, setFoodamount] = useState(1);
  const [selectItem, setSelectItem] = useState("");
  const [page, setPage] = useState(0);
  const [foodData, setFoodData] = useState(data.foodData);
  const [fooditems, setFooditems] = useState(data.calorieRecords[date]);
  const [resultItem, setResultItem] = useState();

  const getsumbit = () => {
    let newcalorieRecords = data.calorieRecords;
    newcalorieRecords[date] = fooditems;
    setData({
      ...data,
      calorieRecords: newcalorieRecords,
    });
  };
  const getIntakecalories = () => {
    const arr = fooditems;
    let intakeCalories = 0;
    let intakefat = 0;
    let intakeCarbs = 0;
    let intakeProtein = 0;

    arr.map((each) => {
      const fddata = findFoodDatbyName(each.name);
      intakeCalories = intakeCalories + Number(fddata.calories * each.amount);
      intakefat = intakefat + Number(fddata.fat * each.amount);
      intakeCarbs = intakeCarbs + Number(fddata.carbs * each.amount);
      intakeProtein = intakeProtein + Number(fddata.protein * each.amount);
    });
    const resultdata = [
      {
        dailynurient: "Your Goal",
        calories: Number(data.userData.recommendCalories),
        fat: Number(Math.round(data.userData.recommendFat)),
        carbs: Number(Math.round(data.userData.recommendCarbs)),
        protein: Number(Math.round(data.userData.recommendProtein)),
      },
      {
        dailynurient: "Current Intake",
        calories: Number(Math.round(intakeCalories)),
        fat: Number(Math.round(intakefat)),
        carbs: Number(Math.round(intakeCarbs)),
        protein: Number(Math.round(intakeProtein)),
      },
      {
        dailynurient: "Remain",
        calories:
          Number(data.userData.recommendCalories) -
          Number(Math.round(intakeCalories)),
        fat:
          Number(Math.round(data.userData.recommendFat)) -
          Number(Math.round(intakefat)),
        carbs:
          Number(Math.round(data.userData.recommendCarbs)) -
          Number(Math.round(intakeCarbs)),
        protein:
          Number(Math.round(data.userData.recommendProtein)) -
          Number(Math.round(intakeProtein)),
      },
    ];
    setPage(2);
    setResultItem(resultdata);
    console.log(resultdata);
  };

  function foodExists(name) {
    return data.foodData.some(function (el) {
      return el.name === name;
    });
  }

  function foodAlreadyExists(name) {
    return fooditems.some(function (el) {
      return el.name === name;
    });
  }

  function findFoodDatbyName(name) {
    return data.foodData.find((element) => {
      return element.name === name;
    });
  }

  const addData = () => {
    if (foodname && foodtime && foodamount && !foodAlreadyExists(foodname)) {
      console.log(foodname && foodtime && foodamount);
      if (foodExists(foodname)) {
        const data = findFoodDatbyName(foodname);

        const newElement = {
          time: foodtime,
          name: foodname,
          calories: data.calories,
          fat: data.fat,
          carbs: data.carbs,
          protein: data.protein,
          amount: foodamount,
        };
        setFooditems((oldArray) => [...oldArray, newElement]);
        setFoodname("");
        setFoodtime(now.getHours() + ":" + now.getMinutes());
        setFoodamount(1);
      }
    }
  };

  const removeData = (name) => {
    let del = [];
    fooditems.map((item) => {
      if (item.name !== name) {
        del.push(item);
      }
    });
    setFooditems(del);
  };

  const addAmount = (name) => {
    let del = [];
    fooditems.map((item) => {
      if (item.name !== name) {
        del.push(item);
      } else {
        let newitem = item;
        newitem.amount = newitem.amount + 1;
        del.push(item);
      }
    });
    setFooditems(del);
  };

  const removeAmount = (name) => {
    let del = [];
    fooditems.map((item) => {
      if (item.name !== name) {
        del.push(item);
      } else {
        let newitem = item;
        if (newitem.amount !== 1) {
          newitem.amount = newitem.amount - 1;
        }

        del.push(item);
      }
    });
    setFooditems(del);
  };

  const displayNutrientsItems = () => {
    const result = [];

    for (let i = 0; i < fooditems.length; i++) {
      let singleFooditem = fooditems[i];
      const fddata = findFoodDatbyName(singleFooditem.name);

      result.push(
        <div
          className="calorieIntake__body_item_container"
          onClick={() => {
            if (selectItem !== fddata.name) {
              setSelectItem(fddata.name);
            }
          }}
        >
          <div className="calorieIntake__body__header_item">{fddata.name}</div>
          <div className="calorieIntake__body__header_item">
            {Math.ceil(fddata.fat) * singleFooditem.amount}g
          </div>
          <div className="calorieIntake__body__header_item">
            {Math.ceil(fddata.carbs) * singleFooditem.amount}g
          </div>
          <div className="calorieIntake__body__header_item">
            {Math.ceil(fddata.protein) * singleFooditem.amount}g
          </div>
          <div className="calorieIntake__body_foodIntakeItem_ammount_table ">
            <MdAdd
              onClick={() => addAmount(fddata.name)}
              className="calorieIntake__body_foodIntakeItem_puls_icon"
            />
            {singleFooditem.amount}
            <MdRemove
              onClick={() => {
                removeAmount(fddata.name);
              }}
              className="calorieIntake__body_foodIntakeItem_minus_icon"
            />
          </div>
        </div>
      );
    }

    return result;
  };

  const displayItems = () => {
    const result = [];

    for (let i = 0; i < fooditems.length; i++) {
      let singleFooditem = fooditems[i];
      const fddata = findFoodDatbyName(singleFooditem.name);
      result.push(
        <div
          className="calorieIntake__body_item_container"
          onClick={() => {
            if (selectItem !== fddata.name) {
              setSelectItem(fddata.name);
            }
          }}
        >
          <div className="calorieIntake__body__header_item">
            {singleFooditem.time}
          </div>
          <div className="calorieIntake__body__header_item">{fddata.name}</div>
          <div className="calorieIntake__body__header_item">
            {Math.ceil(fddata.calories) * singleFooditem.amount}kcal
          </div>
          <div className="calorieIntake__body_foodIntakeItem_ammount_table ">
            <MdAdd
              onClick={() => addAmount(fddata.name)}
              className="calorieIntake__body_foodIntakeItem_puls_icon"
            />
            {singleFooditem.amount}
            <MdRemove
              onClick={() => {
                removeAmount(fddata.name);
              }}
              className="calorieIntake__body_foodIntakeItem_minus_icon"
            />
          </div>
          <div className="calorieIntake__body__header_item">
            {" "}
            {selectItem === fddata.name && (
              <MdDeleteOutline
                onClick={() => {
                  removeData(fddata.name);
                }}
                className="calorieIntake__body_foodIntakeItem_delete_icon"
              />
            )}
          </div>
        </div>
      );
    }

    return result;
  };

  const displayResult = () => {
    const result = [];

    result.push(
      <div className="calorieIntake__body__table__header">
        <div className="calorieIntake__body___table__header_item">
          Daily Nurient
        </div>
        <div className="calorieIntake__body___table__header_item">
          Calories{" "}
        </div>
        <div className="calorieIntake__body___table__header_item">Fat</div>
        <div className="calorieIntake__body___table__header_item">Carbs</div>
        <div className="calorieIntake__body___table__header_item">Protein</div>
      </div>
    );
    for (let i = 0; i < resultItem.length; i++) {
      let singleResultItem = resultItem[i];
      result.push(
        <div className="calorieIntake__body___table__item_container">
          <div className="calorieIntake__body__table_item">
            {singleResultItem.dailynurient}
          </div>
          <div className="calorieIntake__body__table_item">
            {singleResultItem.calories}kcal
          </div>
          <div className="calorieIntake__body__table_item">
            {singleResultItem.fat}g
          </div>
          <div className="calorieIntake__body__table_item">
            {singleResultItem.carbs}g
          </div>
          <div className="calorieIntake__body__table_item">
            {singleResultItem.protein}g
          </div>
        </div>
      );
    }

    return result;
  };

  return (
    <>
      {page === 0 ? (
        <>
          <div className="calorieIntake__header">
            <div className="calorieIntake__head__title">
              {" "}
              Record your Daily nutrients!{" "}
            </div>
          </div>

          <div className="calorieIntake">
            <div className="calorieIntake__body">
              {/* <FoodIntakeItem/> */}
              <div className="calorieIntake__head__section">
                {" "}
                <div className="calorieIntake__head__edit_food">
                  ADD or Edit Food
                </div>
                <div className="calorieIntake__head__date ">
                  <Link
                    to="/calendarViewPage"
                    style={{ textDecoration: "none" }}
                  >
                    {date}
                  </Link>
                </div>
              </div>

              <div className="calorieIntake__body__header">
                <div className="calorieIntake__body__header_item_for_header">
                  Time
                </div>
                <div className="calorieIntake__body__header_item_for_header">
                  Name
                </div>
                <div className="calorieIntake__body__header_item_for_header">
                  Calorie
                </div>
                <div className="calorieIntake__body__header_item_for_header">
                  Amount
                </div>
                <div className="calorieIntake__body__header_item_for_operation">
                  Operation
                </div>
              </div>
              {displayItems()}

              <div className="calorieIntake__body_item_container">
                <input
                  type="type"
                  placeholder="00:00"
                  value={foodtime}
                  onChange={(event) => {
                    setFoodtime(event.target.value);
                  }}
                  className="calorieIntake__body_foodIntakeItem_time_input_style"
                />
                <input
                  type="type"
                  placeholder="Name"
                  value={foodname}
                  onChange={(event) => {
                    setFoodname(event.target.value);
                  }}
                  className="calorieIntake__body_foodIntakeItem_time_input_style"
                />
                <div className="calorieIntake__body__header_item"></div>
                <div className="calorieIntake__body_foodIntakeItem_ammount_table ">
                  <MdAdd
                    onClick={() => setFoodamount(foodamount + 1)}
                    className="calorieIntake__body_foodIntakeItem_puls_icon"
                  />
                  {foodamount}
                  <MdRemove
                    onClick={() => {
                      if (foodamount !== 1) {
                        setFoodamount(foodamount - 1);
                      }
                    }}
                    className="calorieIntake__body_foodIntakeItem_minus_icon"
                  />
                </div>

                <div className="calorieIntake__body__header_item">
                  <div
                    className={
                      foodname &&
                      foodtime &&
                      foodamount &&
                      !foodAlreadyExists(foodname)
                        ? "calorieIntake__body_button "
                        : "calorieIntake__body_button_disabled"
                    }
                    onClick={() => {
                      if (
                        foodname &&
                        foodtime &&
                        foodamount &&
                        !foodAlreadyExists(foodname)
                      ) {
                        setData({
                          ...data,
                          editProfileModal: !data.editProfileModal,
                        });
                      }
                    }}
                  >
                    ADD
                  </div>
                </div>
              </div>
              <div
                className="calorieIntake__head__history"
                onClick={() => setPage(1)}
              >
                View Detail nutrients{" "}
              </div>

              <div
                className="calorieIntake__body__button"
                onClick={() => getIntakecalories()}
              >
                See Result
              </div>
            </div>
          </div>
        </>
      ) : page === 1 ? (
        <>
          <div className="calorieIntake__header">
            <div className="calorieIntake__head__title">
              {" "}
              Record your Daily nutrients!{" "}
            </div>
          </div>

          <div className="calorieIntake">
            <div className="calorieIntake__body">
              {/* <FoodIntakeItem/> */}
              <div className="calorieIntake__head__section">
                {" "}
                <div className="calorieIntake__head__edit_food">
                  ADD or Edit Food
                </div>
                <div className="calorieIntake__head__date ">
                  <Link
                    to="/calendarViewPage"
                    style={{ textDecoration: "none" }}
                  >
                    {date}
                  </Link>
                </div>
              </div>
              <div className="calorieIntake__body__header">
                <div className="calorieIntake__body__header_item_for_header">
                  Name
                </div>
                <div className="calorieIntake__body__header_item_for_header">
                  Fat
                </div>
                <div className="calorieIntake__body__header_item_for_header">
                  Carbs
                </div>
                <div className="calorieIntake__body__header_item_for_header">
                  Protein
                </div>
                <div className="calorieIntake__body__header_item_for_header">
                  Amount
                </div>
              </div>
              {displayNutrientsItems()}

              <div
                className="calorieIntake__head__history"
                onClick={() => setPage(0)}
              >
                Back to the record{" "}
              </div>

              <div
                className="calorieIntake__body__button"
                onClick={() => getIntakecalories()}
              >
                See Result
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {" "}
          <div className="calorieIntake__header">
            <div className="calorieIntake__head__title">
              {" "}
              Calorie Calculation Result!{" "}
            </div>
          </div>
          <div className="calorieIntake">
            <div className="calorieIntake__body">
              <div className="calorieIntake__head__section">
                {" "}
                <div className="calorieIntake__head__edit_food">
                  ADD or Edit Food
                </div>
                <div className="calorieIntake__head__date ">
                  <Link
                    to="/calendarViewPage"
                    style={{ textDecoration: "none" }}
                  >
                    {date}
                  </Link>
                </div>
              </div>

              {displayResult()}

              {/* <FoodIntakeResultItem /> */}
              <div
                className="calorieIntake__head__history"
                onClick={() => setPage(0)}
              >
                Back to the record{" "}
              </div>

              <Link to="/calendarViewPage">
                <div
                  className="calorieIntake__body__button"
                  onClick={() => getsumbit()}
                >
                  Return
                </div>
              </Link>
            </div>
          </div>
        </>
      )}

      <EditProfileModal
        foodName={foodname}
        foodtime={foodtime}
        foodamount={foodamount}
        data={data}
        setFoodName={setFoodname}
        setFoodtime={setFoodtime}
        setFooditems={setFooditems}
        setFoodamount={setFoodamount}
        setData={setData}
      ></EditProfileModal>
    </>
  );
};

export default CalorieIntakePage;
