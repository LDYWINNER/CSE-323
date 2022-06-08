import React, { useState, useEffect } from "react";
import "./EditProfileModal.css";
import { BsArrowLeft, BsSearch } from "react-icons/bs";
import { Link } from "react-router-dom";
// RegisterModal
const EditProfileModal = ({
  foodName,
  foodtime,
  foodamount,
  setFoodName,
  setFoodtime,
  setFoodamount,
  data,
  setData,
  setFooditems,
}) => {
  useEffect(() => {
    let exist = foodAlreadyExists(foodName);
    setAvailable(exist);
    setFoodName(foodName);
    if (exist) {
      let efood = findFoodDatbyName(foodName);
      setCalorie(efood.calories);
      setFoodFat(efood.fat);
      setFoodProtein(efood.protein);
      setFoodCarbs(efood.carbs);
    } else {
      setCalorie(0);
      setFoodFat(0);
      setFoodProtein(0);
      setFoodCarbs(0);
    }
  }, [foodName]);
  const [userName, setUserName] = useState();
  const [isavailable, setAvailable] = useState(false);
  const [valueSearch, setSearch] = useState("");
  const [list, setList] = useState({});
  const [foodCalorie, setCalorie] = useState(0);
  const [foodFat, setFoodFat] = useState(0);
  const [foodProtein, setFoodProtein] = useState(0);
  const [foodCarbs, setFoodCarbs] = useState(0);

  const addData = () => {
    if (foodName && foodtime && foodamount) {
      const data = findFoodDatbyName(foodName);

      const newElement = {
        time: foodtime,
        name: foodName,
        calories: data.calories,
        fat: data.fat,
        carbs: data.carbs,
        protein: data.protein,
        amount: foodamount,
      };
      setFooditems((oldArray) => [...oldArray, newElement]);
      setFoodName("");
      setFoodtime("");
      setFoodamount(1);
    }
  };

  const editFood = () => {
    let newfood = {
      name: foodName,
      calories: foodCalorie,
      fat: foodFat,
      carbs: foodCarbs,
      protein: foodProtein,
    };

    let newfooddata = data.foodData;
    let newlist = [];
    for (let i = 0; i < newfooddata.length; i++) {
      if (newfooddata[i].name !== foodName) {
        newlist.push(newfooddata[i]);
      }
    }
    newlist.push(newfood);

    setData({
      ...data,
      editProfileModal: !data.editProfileModal,
      foodData: newlist,
    });
    setFoodName("");
    setCalorie(0);
    setFoodFat(0);
    setFoodProtein(0);
    setFoodCarbs(0);
  };

  const addFood = () => {
    let newfood = {
      name: foodName,
      calories: foodCalorie,
      fat: foodFat,
      carbs: foodCarbs,
      protein: foodProtein,
    };

    let newfooddata = data.foodData;
    newfooddata.push(newfood);

    setData({
      ...data,
      editProfileModal: !data.editProfileModal,
      foodData: newfooddata,
    });
    setFoodName("");
    setCalorie(0);
    setFoodFat(0);
    setFoodProtein(0);
    setFoodCarbs(0);
  };
  function foodAlreadyExists(name) {
    return data.foodData.some(function (el) {
      return el.name === name;
    });
  }

  function findFoodDatbyName(name) {
    return data.foodData.find((element) => {
      return element.name === name;
    });
  }

  const foodNameChange = (foodname) => {
    let exist = foodAlreadyExists(foodName);
    setFoodName(foodname);
    if (exist) {
      let efood = findFoodDatbyName(foodName);
      setCalorie(efood.calories);
      setFoodFat(efood.fat);
      setFoodProtein(efood.protein);
      setFoodCarbs(efood.carbs);
    } else {
    }
  };
  return (
    <>
      {data.editProfileModal && (
        <div className="register">
          <div className="register__header">
            <BsArrowLeft
              className="register__back"
              onClick={() =>
                setData({
                  ...data,
                  editProfileModal: !data.editProfileModal,
                })
              }
            ></BsArrowLeft>
            <div
              className="register__home"
              onClick={() =>
                setData({
                  ...data,
                  editProfileModal: !data.editProfileModal,
                })
              }
            >
              DAA
            </div>
          </div>

          <div className="register__main">
            <div className="register__title">ADD or Edit Food</div>

            <form className="register__main-content">
              <br></br>
              <div className="register_subtitle">Type food name </div>
              <input
                type="text"
                className="registertag__main-search-input"
                placeholder="foodname"
                value={foodName}
                onChange={(event) => {
                  let exist = foodAlreadyExists(event.target.value);
                  setAvailable(exist);
                  setFoodName(event.target.value);
                  if (exist) {
                    let efood = findFoodDatbyName(event.target.value);
                    setCalorie(efood.calories);
                    setFoodFat(efood.fat);
                    setFoodProtein(efood.protein);
                    setFoodCarbs(efood.carbs);
                  } else {
                    setCalorie(0);
                    setFoodFat(0);
                    setFoodProtein(0);
                    setFoodCarbs(0);
                  }
                  // foodNameChange(event.target.value);
                }}
              ></input>
              <div className="register__name-warning">
                {isavailable ? "Exist database" : "Does not exist database"}
              </div>
              <br></br>
              <div className="register_subtitle"> Type Food Calorie </div>

              <div className="registertag__main-content">
                <div className="registertag__main-search">
                  <input
                    type="number"
                    className="registertag__main-search-input"
                    placeholder="Calorie"
                    value={foodCalorie}
                    onChange={(event) => {
                      setCalorie(event.target.value);
                    }}
                  ></input>
                </div>

                <div></div>
              </div>
              <div className="register_subtitle"> Type Food Fat </div>

              <div className="registertag__main-content">
                <div className="registertag__main-search">
                  <input
                    type="number"
                    className="registertag__main-search-input"
                    placeholder="Fat"
                    value={foodFat}
                    onChange={(event) => {
                      setFoodFat(event.target.value);
                    }}
                  ></input>
                </div>

                <div></div>
              </div>
              <div className="register_subtitle"> Type Food Protein </div>

              <div className="registertag__main-content">
                <div className="registertag__main-search">
                  <input
                    type="number"
                    className="registertag__main-search-input"
                    placeholder="Protein"
                    value={foodProtein}
                    onChange={(event) => {
                      setFoodProtein(event.target.value);
                    }}
                  ></input>
                </div>

                <div></div>
              </div>
              <div className="register_subtitle"> Type Food Carbohydrate </div>

              <div className="registertag__main-content">
                <div className="registertag__main-search">
                  <input
                    type="number"
                    className="registertag__main-search-input"
                    placeholder="Carbohydrate"
                    value={foodCarbs}
                    onChange={(event) => {
                      setFoodCarbs(event.target.value);
                    }}
                  ></input>
                </div>

                <div></div>
              </div>

              {!(
                foodName
                // foodCalorie &&
                // foodFat &&
                // foodProtein &&
                // foodCarbs
              ) ? (
                <div
                  className="register__register_unavailable"
                  onClick={() => {}}
                >
                  {" "}
                  Unavailable
                </div>
              ) : isavailable ? (
                <div
                  className="register__register"
                  onClick={() => {
                    editFood();
                    addData();
                  }}
                >
                  {" "}
                  Edit and ADD Food
                </div>
              ) : (
                <div
                  className="register__register"
                  onClick={() => {
                    addFood();
                    addData();
                  }}
                >
                  {" "}
                  ADD Food
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default EditProfileModal;
