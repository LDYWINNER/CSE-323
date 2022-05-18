import "./FoodIntakeItem.css";
import React, { useState, useEffect } from "react";
import { MdAdd, MdRemove, MdDeleteOutline } from "react-icons/md";

const URL = "https://jsonplaceholder.typicode.com/users";

const FoodIntakeItem = () => {
  const [foodname, setFoodname] = useState("");
  const [foodtime, setFoodtime] = useState("00:00");
  const [foodamount, setFoodamount] = useState(0);
  const [foodData, setFoodData] = useState([
    {
      name: "Frozen yoghurt",
      calories: 159,
      fat: 6.0,
      carbs: 24,
      protein: 4.0,
    },
    {
      name: "Ice cream sandwich",
      calories: 237,
      fat: 9.0,
      carbs: 37,
      protein: 4.3,
    },
    { name: "Eclair", calories: 262, fat: 16.0, carbs: 24, protein: 6.0 },
    { name: "Cupcake", calories: 305, fat: 3.7, carbs: 67, protein: 4.3 },
    { name: "Gingerbread", calories: 356, fat: 16.0, carbs: 49, protein: 3.9 },
    { name: "cake", calories: 200, fat: 1.0, carbs: 49, protein: 3.9 },
  ]);

  const [fooditems, setFooditems] = useState([
    {
      time: "12:00",
      name: "Frozen yoghurt",
      calories: 159,
      fat: 6.0,
      carbs: 24,
      protein: 4.0,
      amount: 1,
    },
    {
      time: "16:00",
      name: "Ice cream sandwich",
      calories: 237,
      fat: 9.0,
      carbs: 37,
      protein: 4.3,
      amount: 1,
    },
    {
      time: "18:00",
      name: "Eclair",
      calories: 262,
      fat: 16.0,
      carbs: 24,
      protein: 6.0,
      amount: 1,
    },
    {
      time: "20:00",
      name: "Cupcake",
      calories: 305,
      fat: 3.7,
      carbs: 67,
      protein: 4.3,
      amount: 1,
    },
    {
      time: "22:00",
      name: "Gingerbread",
      calories: 356,
      fat: 16.0,
      carbs: 49,
      protein: 3.9,
      amount: 1,
    },
  ]);

  function foodExists(name) {
    return foodData.some(function (el) {
      return el.name === name;
    });
  }

  function findFoodDatbyName(name) {
    return foodData.find((element) => {
      return element.name === name;
    });
  }

  const addData = () => {
    if (foodname && foodtime && foodamount) {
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
        setFoodtime("00:00");
        setFoodamount(0);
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

  const renderHeader = () => {
    let headerElement = [
      "Time",
      "Name",
      "Calories",
      "Fat",
      "Carbs",
      "Protein",
      "Amount",
      "Operation",
    ];

    return headerElement.map((key, index) => {
      return <th key={index}>{key.toUpperCase()}</th>;
    });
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

  const renderBody = () => {
    return (
      fooditems &&
      fooditems.map(({ time, name, calories, fat, carbs, protein, amount }) => {
        return (
          <tr key={name}>
            <td>{time}</td>
            <td>{name}</td>
            <td>{Math.ceil(calories) * amount}</td>
            <td>{Math.ceil(fat) * amount}g</td>
            <td>{Math.ceil(carbs) * amount}g</td>
            <td>{Math.ceil(protein) * amount}g</td>
            <td>
              <div className="foodIntakeItem_ammount_table">
                <MdAdd
                  className="foodIntakeItem_puls_icon"
                  onClick={() => addAmount(name)}
                />
                {amount}{" "}
                <MdRemove
                  className="foodIntakeItem_minus_icon"
                  onClick={() => {
                    removeAmount(name);
                  }}
                />
              </div>{" "}
            </td>
            <td className="opration">
              <button className="button" onClick={() => removeData(name)}>
                Delete
              </button>
            </td>
          </tr>
        );
      })
    );
  };

  return (
    <>
      <h1 id="title">React Table</h1>
      <table id="employee">
        <thead>
          <tr>{renderHeader()}</tr>
        </thead>
        <tbody>{renderBody()}</tbody>
        <tbody>
          {" "}
          <tr key={20}>
            <td>
              <input
                className="foodIntakeItem_time_input_style"
                type="time"
                value={foodtime}
                onChange={(event) => {
                  setFoodtime(event.target.value);
                }}
              ></input>
            </td>
            <td>
              <input
                className="foodIntakeItem_text_input_style"
                type="type"
                value={foodname}
                onChange={(event) => {
                  setFoodname(event.target.value);
                }}
              ></input>
            </td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>
              <div className="foodIntakeItem_ammount_table">
                <MdAdd
                  className="foodIntakeItem_puls_icon"
                  onClick={() => setFoodamount(foodamount + 1)}
                />
                {foodamount}{" "}
                <MdRemove
                  className="foodIntakeItem_minus_icon"
                  onClick={() => {
                    if (foodamount !== 0) {
                      setFoodamount(foodamount - 1);
                    }
                  }}
                />
              </div>{" "}
              {/* <input
                className="foodIntakeItem_input_style"
                type="number"
                value={foodamount}
                onChange={(event) => {
                  setFoodamount(event.target.value);
                }}
              ></input> */}
            </td>
            <td className="opration">
              <button className="button" onClick={() => addData()}>
                Add
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default FoodIntakeItem;
