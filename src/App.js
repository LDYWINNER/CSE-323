import "./App.css";
import Header from "./components/Header/Header";
import MainPage from "./pages/MainPage/MainPage";
import CalorieIntakePage from "./pages/CalorieIntakePage/CalorieIntakePage";
import CalorieIntakeResultPage from "./pages/CalorieIntakeResultPage/CalorieIntakeResultPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AlarmListPage from "./pages/AlarmListPage/AlarmListPage";
import AlarmSettingPage from "./pages/AlarmSettingPage/AlarmSettingPage";
import GraphViewPage from "./pages/GraphViewPage/GraphViewPage";
import SetGoalPage from "./pages/SetGoalPage/SetGoalPage";
import CalendarViewPage from "./pages/CalendarViewPage/CalendarViewPage";
import React, { useState } from "react";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import EditProfileModal from "./modal/EditProfileModal";
// import Header from "./components/Header/Header";
function App() {
  let foodData = [
    {
      name: "Apple",
      calories: 159,
      fat: 6.0,
      carbs: 24,
      protein: 4.0,
    },
    {
      name: "Curry",
      calories: 237,
      fat: 9.0,
      carbs: 37,
      protein: 4.3,
    },
    { name: "Pizza", calories: 262, fat: 16.0, carbs: 24, protein: 6.0 },
    { name: "Salad", calories: 305, fat: 3.7, carbs: 67, protein: 4.3 },
    {
      name: "Toast",
      calories: 356,
      fat: 16.0,
      carbs: 49,
      protein: 3.9,
    },
    { name: "Sushi", calories: 200, fat: 1.0, carbs: 49, protein: 3.9 },
  ];

  let userData = {
    age: -1,
    Gender: -1,
    height: -1,
    currentweight: -1,
    goalweight: -1,
    recommendCalories: 1800,
    recommendFat: 60,
    recommendCarbs: 100,
    recommendProtein: 100,
  };

  let calorieRecord = [
    {
      time: "12:00",
      name: "Apple",
      calories: 159,
      fat: 6.0,
      carbs: 24,
      protein: 4.0,
      amount: 1,
    },
    {
      time: "16:00",
      name: "Curry",
      calories: 237,
      fat: 9.0,
      carbs: 37,
      protein: 4.3,
      amount: 1,
    },
    {
      time: "18:00",
      name: "Pizza",
      calories: 262,
      fat: 16.0,
      carbs: 24,
      protein: 6.0,
      amount: 1,
    },
    {
      time: "20:00",
      name: "Salad",
      calories: 305,
      fat: 3.7,
      carbs: 67,
      protein: 4.3,
      amount: 1,
    },
    {
      time: "22:00",
      name: "Toast",
      calories: 356,
      fat: 16.0,
      carbs: 49,
      protein: 3.9,
      amount: 1,
    },
  ];
  let calorieRecords = { "2022.05.21": calorieRecord, "2022.05.22": [] };

  const [data, setData] = useState({
    foodData,
    userData,
    calorieRecords,
    editProfileModal: false,
  });

  const [alarmSettings, setAlarmSettings] = useState([]);

  return (
    <Router>
      <EditProfileModal data={data} setData={setData}></EditProfileModal>
      <Header />

      <div className="article">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/calendarViewPage" element={<CalendarViewPage />} />
          <Route path="/graphViewPage" element={<GraphViewPage />} />
          <Route
            path="/setGoalPage"
            element={<SetGoalPage data={data} setData={setData} />}
          />
          <Route
            path="/calorieIntakePage"
            element={<CalorieIntakePage data={data} setData={setData} />}
          />
          <Route
            path="/calorieIntakeResultPage"
            element={<CalorieIntakeResultPage />}
          />
          <Route
            path="/calorieIntakePage/:date"
            element={<CalorieIntakePage data={data} setData={setData} />}
          />
          <Route
            path="/alarmListPage"
            element={
              <AlarmListPage
                alarmSettings={alarmSettings}
                setAlarmSettings={setAlarmSettings}
              />
            }
          />
          <Route
            path="/alarmSettingPage"
            element={
              <AlarmSettingPage
                alarmSettings={alarmSettings}
                setAlarmSettingssetAlarmSettings={setAlarmSettings}
              />
            }
          />
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
