import React, { useState } from "react";
import "./CalorieIntakePage.css";
// import FoodIntakeItem from "../../components/FoodIntakeItem/FoodIntakeItem";
import { Link, useParams } from "react-router-dom";
import { MdAdd, MdRemove, MdDeleteOutline } from "react-icons/md";

const CalorieIntakePage = (data, setData) => {
  const { date } = useParams();
  const [foodname, setFoodname] = useState("");
  const [foodtime, setFoodtime] = useState("00:00");
  const [foodamount, setFoodamount] = useState(0);
  const [foodData, setFoodData] = useState([]);

  const displayItems = () => {
    const result = [];
    //let i = 0; i < arr.length; i ++
    for (let i = 0; i < 3; i++) {
      result.push(
        <div className="calorieIntake__body_item_container">
          <div className="calorieIntake__body__header_item">16:00</div>
          <div className="calorieIntake__body__header_item">Apple</div>
          <div className="calorieIntake__body__header_item">240kcal</div>
          <div className="calorieIntake__body_foodIntakeItem_ammount_table ">
            <MdAdd className="calorieIntake__body_foodIntakeItem_puls_icon" />
            1
            <MdRemove className="calorieIntake__body_foodIntakeItem_minus_icon" />
          </div>
          <div className="calorieIntake__body__header_item">
            {" "}
            <MdDeleteOutline className="calorieIntake__body_foodIntakeItem_delete_icon" />
          </div>
        </div>
      );
    }

    return result;
  };

  return (
    <>
      {date !== " " ? (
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
              <div className="calorieIntake__head__date ">
                <Link to="/calendarViewPage">{date}</Link>
              </div>
              <div className="calorieIntake__body__header">
                <div className="calorieIntake__body__header_item">Time</div>
                <div className="calorieIntake__body__header_item">Name</div>
                <div className="calorieIntake__body__header_item">Calorie</div>
                <div className="calorieIntake__body__header_item">Amount</div>
                <div className="calorieIntake__body__header_item_for_operation">
                  Operation
                </div>
              </div>
              {displayItems()}

              <div className="calorieIntake__body_item_container">
                <input
                  type="type"
                  placeholder="00:00"
                  className="calorieIntake__body_foodIntakeItem_time_input_style"
                />
                <input
                  type="type"
                  placeholder="Name"
                  className="calorieIntake__body_foodIntakeItem_time_input_style"
                />
                <div className="calorieIntake__body__header_item"></div>
                <div className="calorieIntake__body_foodIntakeItem_ammount_table ">
                  <MdAdd className="calorieIntake__body_foodIntakeItem_puls_icon" />
                  {foodamount}
                  <MdRemove className="calorieIntake__body_foodIntakeItem_minus_icon" />
                </div>
                <div className="calorieIntake__body__header_item">
                  <div className="calorieIntake__body_button">ADD</div>
                </div>
              </div>

              <Link to="/calorieIntakeResultPage">
                <div className="calorieIntake__body__button">Next</div>
              </Link>
            </div>
          </div>
        </>
      ) : (
        <></>
      )}
    </>
  );
};

export default CalorieIntakePage;
