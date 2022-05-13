import "./App.css";
import Header from "./components/Header/Header";
import MainPage from "./pages/MainPage/MainPage";
import CalorieIntakePage from "./pages/CalorieIntakePage/CalorieIntakePage";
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
        </Routes>
      </div>
    </Router>
  );
}

export default App;
