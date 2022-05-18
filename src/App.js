import './App.css';
import Header from './components/Header/Header';
import MainPage from './pages/MainPage/MainPage';
import CalorieIntakePage from './pages/CalorieIntakePage/CalorieIntakePage';
import CalorieIntakeResultPage from './pages/CalorieIntakeResultPage/CalorieIntakeResultPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AlarmListPage from './pages/AlarmListPage/AlarmListPage';
import AlarmSettingPage from './pages/AlarmSettingPage/AlarmSettingPage';
import GraphViewPage from './pages/GraphViewPage/GraphViewPage';
import SetGoalPage from './pages/SetGoalPage/SetGoalPage';
import CalendarViewPage from './pages/CalendarViewPage/CalendarViewPage'

// import Header from "./components/Header/Header";
function App() {
	return (
		<Router>
			<Header />

			<div className="article">
				<Routes>
					<Route path="/" element={<MainPage />} />
					<Route path="/calendarViewPage" element={<CalendarViewPage />}/>
					<Route path="/graphViewPage" element={<GraphViewPage />}/>
					<Route path="/setGoalPage" element={<SetGoalPage />}/>
					<Route path="/calorieIntakePage" element={<CalorieIntakePage />} />
					<Route
						path="/calorieIntakeResultPage"
						element={<CalorieIntakeResultPage />}
					/>
					<Route path="/alarmListPage" element={<AlarmListPage />} />
					<Route path="/alarmSettingPage" element={<AlarmSettingPage />} />
					{/* <Route path="*" element={<NotFound />} /> */}
				</Routes>
			</div>
		</Router>
	);
}

export default App;
