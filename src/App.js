import "./App.css";
import Header from "./components/Header/Header";
import MainPage from "./pages/MainPage/MainPage";
import CalorieIntakePage from "./pages/CalorieIntakePage/CalorieIntakePage";
import CalorieIntakeResultPage from "./pages/CalorieIntakeResultPage/CalorieIntakeResultPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./components/Header/Header";
function App() {
  return (
    <Router>
      <Header />

      <div className="article">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/calorieIntakePage" element={<CalorieIntakePage />} />
          <Route
            path="/calorieIntakeResultPage"
            element={<CalorieIntakeResultPage />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
