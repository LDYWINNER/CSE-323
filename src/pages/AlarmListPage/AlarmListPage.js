import { Link, useLocation } from 'react-router-dom';
import AlarmBox from '../../components/AlarmBox/AlarmBox';
import './AlarmListPage.css';

function AlarmListPage(alarmSettings, setAlarmSettings) {
	// const alarm_box = document.getElementById('alarm-box');
	let location = useLocation();
	let inputSetting = location.state;

	// REVIEW below is logged twice in the consol and I don't know why???
	console.table(inputSetting);
	// console.table(alarmSettings);

	const renderAlarmBox = () => {
		// FIXME: <AlamrBox /> 에 데이터 넘겨주면서 렌더링하기
		if (inputSetting) {
			console.log('inputSetting exists!');
			console.log('inputSetting.alarmSetting:     ', inputSetting.alarmSetting);
			console.log(alarmSettings);
			// inputSetting.map((input, idx) => {
			// 	return (
			// 		<div>
			// 			<p key={idx}>{input.alarmSetting.hour}</p>
			// 			<p key={idx}>{input.alarmSetting.minute}</p>
			// 			<p key={idx}>{input.alarmSetting.ampm}</p>
			// 			<p key={idx}>{input.alarmSetting.reminder}</p>
			// 			<p key={idx}>{input.alarmSetting.title}</p>
			// 			<p key={idx}>{input.alarmSetting.days[0]}</p>
			// 			<p key={idx}>{input.alarmSetting.options[0]}</p>
			// 		</div>
			// 	);
			// });
			return <AlarmBox inputSetting={inputSetting} />;
		} else {
			console.log('inputSetting does NOT exists!');
		}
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
