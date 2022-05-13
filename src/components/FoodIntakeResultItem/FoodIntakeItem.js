import "./FoodIntakeResultItem.css";
import React, { useState, useEffect } from "react";

const URL = "https://jsonplaceholder.typicode.com/users";

const FoodIntakeResultItem = () => {
  const dummyarr = [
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
  ];
  // function getIntakecalories(arr) {
  //   let intakeCalories = 0;
  //   let intakefat = 0;
  //   let intakeCarbs = 0;
  //   let intakeProtein = 0;
  //   arr.map((each) => {
  //     intakeCalories = intakeCalories + Number(each.calories);
  //     intakefat = intakefat + Number(each.fat);
  //     intakeCarbs = intakeCarbs + Number(each.carbs);
  //     intakeProtein = intakeProtein + Number(each.protein);
  //   });

  //   const data = {
  //     dailynurient: "Intake",
  //     calories: Number(intakeCalories),
  //     fat: Number(intakefat),
  //     carbs: Number(intakeCarbs),
  //     protein: Number(intakeProtein),
  //   };

  //   return {
  //     dailynurient: "Intake",
  //     calories: Number(intakeCalories),
  //     fat: Number(intakefat),
  //     carbs: Number(intakeCarbs),
  //     protein: Number(intakeProtein),
  //   };
  // }

  const getIntakecalories = () => {
    let intakeCalories = 0;
    let intakefat = 0;
    let intakeCarbs = 0;
    let intakeProtein = 0;
    dummyarr.map((each) => {
      intakeCalories = intakeCalories + Number(each.calories);
      intakefat = intakefat + Number(each.fat);
      intakeCarbs = intakeCarbs + Number(each.carbs);
      intakeProtein = intakeProtein + Number(each.protein);
    });

    const data = {
      dailynurient: "Intake",
      calories: Number(intakeCalories),
      fat: Number(intakefat),
      carbs: Number(intakeCarbs),
      protein: Number(intakeProtein),
    };

    console.log(data);
  };
  const [fooditems, setFooditems] = useState([
    {
      dailynurient: "Recommand",
      calories: 1800,
      fat: 25,
      carbs: 50,
      protein: 2,
    },

    {
      dailynurient: "Intake",
      calories: 800,
      fat: 20,
      carbs: 30,
      protein: 1,
    },
    {
      dailynurient: "Need more",
      calories: 1000,
      fat: 5,
      carbs: 20,
      protein: 1.0,
    },
  ]);

  const renderHeader = () => {
    let headerElement = [
      "Daily Nurient",
      "Calories (kcal)",
      "Fat (g)",
      "Carbs (g)",
      "Protein (g)",
    ];

    return headerElement.map((key, index) => {
      return <th key={index}>{key.toUpperCase()}</th>;
    });
  };

  const renderBody = () => {
    return (
      fooditems &&
      fooditems.map(({ dailynurient, calories, fat, carbs, protein }) => {
        return (
          <tr>
            <td>{dailynurient}</td>
            <td>{calories}</td>
            <td>{fat}</td>
            <td>{carbs}</td>
            <td>{protein}</td>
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
      </table>
    </>
  );
};

export default FoodIntakeResultItem;
