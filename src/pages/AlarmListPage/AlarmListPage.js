import { Link, useLocation } from 'react-router-dom';
import AlarmBox from '../../components/AlarmBox/AlarmBox';
import './AlarmListPage.css';

function AlarmListPage(alarmSettings, setAlarmSettings) {
	// const alarm_box = document.getElementById('alarm-box');
	let location = useLocation();
	let inputSetting = location.state;
	console.table(inputSetting);
	// console.table(inputSetting.alarmSetting);

	const renderAlarmBox = () => {
		return <AlarmBox alarmSettings={alarmSettings} />;
	};

	// const renderBody = () => {
	// 	return (
	// 		fooditems &&
	// 		fooditems.map(({ dailynurient, calories, fat, carbs, protein }) => {
	// 			return (
	// 				<tr>
	// 					<td>{dailynurient}</td>
	// 					<td>{calories}</td>
	// 					<td>{fat}</td>
	// 					<td>{carbs}</td>
	// 					<td>{protein}</td>
	// 				</tr>
	// 			);
	// 		})
	// 	);
	// };

	return (
		<div className="alarm-list-page-wrapper">
			<h1 className="page-title">Alarm List</h1>
			<div id="btn-add-alarm-wrapper">
				<Link to="/alarmSettingPage">
					<button id="btn-add-alarm">Add Alarm</button>
				</Link>
			</div>

			<div className="alarm-list">
				Click the Add Alarm button to add the alarm
				{renderAlarmBox()}
			</div>
		</div>
	);
}

export default AlarmListPage;
