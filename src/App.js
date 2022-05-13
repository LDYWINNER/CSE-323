import logo from "./logo.svg";
import "./App.css";
import Header from "./components/Header/Header";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./components/Header/Header";
function App() {
  return (
    <Router>
      <Header />
    </Router>
  );
}

export default App;
