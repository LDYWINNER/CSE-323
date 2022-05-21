import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AlarmBox from '../../components/AlarmBox/AlarmBox';
import './AlarmListPage.css';

function AlarmListPage(alarmSettings, setAlarmSettings) {
	// const alarm_box = document.getElementById('alarm-box');
	// const alarm_box1 = document.getElementById('alarm-box1');
	// const alarm_box2 = document.getElementById('alarm-box2');
	// const alarm_box3 = document.getElementById('alarm-box3');
	// const [count, setCount] = useState(0);
	var count = 0;
	console.log(
		'🚀 ~ file: AlarmListPage.js ~ line 10 ~ AlarmListPage ~ count',
		count
	);
	let location = useLocation();
	let stateFromSettingPage = location.state;
	if (stateFromSettingPage) {
		count = stateFromSettingPage.count;
		console.log(
			'🚀 ~ file: AlarmListPage.js ~ line 17 ~ AlarmListPage ~ countReturned',
			count
		);
	} else {
		count = 0;
	}

	// REVIEW below is logged twice in the consol and I don't know why???
	console.table(stateFromSettingPage);
	// console.table(alarmSettings);

	// const renderAlarmBox = () => {
	// 	// FIXME: <AlamrBox /> 에 데이터 넘겨주면서 렌더링하기
	// 	if (stateFromSettingPage) {
	// 		console.log('stateFromSettingPage exists!');
	// 		return <AlarmBox setting={stateFromSettingPage.alarmSetting} />;
	// 	} else {
	// 		console.log('stateFromSettingPage does NOT exists!');
	// 	}
	// };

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

	if (count === 0) {
		return (
			<div className="alarm-list-page-wrapper">
				<div className="page-header">
					<h1 className="page-title">Alarm List</h1>
					<div id="btn-add-alarm-wrapper">
						<Link to="/alarmSettingPage" state={{ count: count }}>
							<button id="btn-add-alarm">Add Alarm</button>
						</Link>
					</div>
				</div>

				<div className="alarm-list">
					Click the Add Alarm button to add the alarm
					{/* {renderAlarmBox()} */}
				</div>
			</div>
		);
	}

	if (count === 1) {
		return (
			<div className="alarm-list-page-wrapper">
				<div className="page-header">
					<h1 className="page-title">Alarm List</h1>
					<div id="btn-add-alarm-wrapper">
						<Link to="/alarmSettingPage" state={{ count: count }}>
							<button id="btn-add-alarm">Add Alarm</button>
						</Link>
					</div>
				</div>

				<div className="alarm-list">
					<div className="alarm-box" id="alarm-box1">
						<div className="list-left">
							<div id="time">08:17</div>
							<div id="btn-on-off">
								<button id="btn-on">ON</button>
								<button id="btn-on">OFF</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>Eat Breakfast</div>
							</div>
							<div id="date">
								<div>M W F</div>
							</div>
						</div>
						<div className="list-right">
							<Link to="/alarmSettingPage">
								<button id="btn-setting">Setting</button>
							</Link>
							<button
								id="btn-delete"
								onClick={() => document.getElementById('alarm-box1').remove()}
							>
								Delete
							</button>
						</div>
					</div>
				</div>
			</div>
		);
	}

	if (count === 2) {
		return (
			<div className="alarm-list-page-wrapper">
				<div className="page-header">
					<h1 className="page-title">Alarm List</h1>
					<div id="btn-add-alarm-wrapper">
						<Link to="/alarmSettingPage" state={{ count: count }}>
							<button id="btn-add-alarm">Add Alarm</button>
						</Link>
					</div>
				</div>

				<div className="alarm-list">
					<div className="alarm-box" id="alarm-box1">
						<div className="list-left">
							<div id="time">08:17 AM</div>
							<div id="btn-on-off">
								<button id="btn-on">ON</button>
								<button id="btn-on">OFF</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>Eat Breakfast</div>
							</div>
							<div id="date">
								<div>M W F</div>
							</div>
						</div>
						<div className="list-right">
							<Link to="/alarmSettingPage">
								<button id="btn-setting">Setting</button>
							</Link>
							<button
								id="btn-delete"
								onClick={() => document.getElementById('alarm-box1').remove()}
							>
								Delete
							</button>
						</div>
					</div>
					<div className="alarm-box" id="alarm-box2">
						<div className="list-left">
							<div id="time">01:38 PM</div>
							<div id="btn-on-off">
								<button id="btn-on">ON</button>
								<button id="btn-on">OFF</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>Eat Lunch</div>
							</div>
							<div id="date">
								<div>M W F</div>
							</div>
						</div>
						<div className="list-right">
							<Link to="/alarmSettingPage">
								<button id="btn-setting">Setting</button>
							</Link>
							<button
								id="btn-delete"
								onClick={() => document.getElementById('alarm-box2').remove()}
							>
								Delete
							</button>
						</div>
					</div>
				</div>
			</div>
		);
	}

	if (count === 3) {
		return (
			<div className="alarm-list-page-wrapper">
				<div className="page-header">
					<h1 className="page-title">Alarm List</h1>
					<div id="btn-add-alarm-wrapper">
						<Link to="/alarmSettingPage" state={{ count: count }}>
							<button id="btn-add-alarm">Add Alarm</button>
						</Link>
					</div>
				</div>

				<div className="alarm-list">
					<div className="alarm-box" id="alarm-box1">
						<div className="list-left">
							<div id="time">08:17 AM</div>
							<div id="btn-on-off">
								<button id="btn-on">ON</button>
								<button id="btn-on">OFF</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>Eat Breakfast</div>
							</div>
							<div id="date">
								<div>M W F</div>
							</div>
						</div>
						<div className="list-right">
							<Link to="/alarmSettingPage">
								<button id="btn-setting">Setting</button>
							</Link>
							<button
								id="btn-delete"
								onClick={() => document.getElementById('alarm-box1').remove()}
							>
								Delete
							</button>
						</div>
					</div>
					<div className="alarm-box" id="alarm-box2">
						<div className="list-left">
							<div id="time">01:38 PM</div>
							<div id="btn-on-off">
								<button id="btn-on">ON</button>
								<button id="btn-on">OFF</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>Eat Lunch</div>
							</div>
							<div id="date">
								<div>M W F</div>
							</div>
						</div>
						<div className="list-right">
							<Link to="/alarmSettingPage">
								<button id="btn-setting">Setting</button>
							</Link>
							<button
								id="btn-delete"
								onClick={() => document.getElementById('alarm-box2').remove()}
							>
								Delete
							</button>
						</div>
					</div>
					<div className="alarm-box" id="alarm-box3">
						<div className="list-left">
							<div id="time">07:02 PM</div>
							<div id="btn-on-off">
								<button id="btn-on">ON</button>
								<button id="btn-on">OFF</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>Eat Dinner</div>
							</div>
							<div id="date">
								<div>M W F</div>
							</div>
						</div>
						<div className="list-right">
							<Link to="/alarmSettingPage">
								<button id="btn-setting">Setting</button>
							</Link>
							<button
								id="btn-delete"
								onClick={() => document.getElementById('alarm-box3').remove()}
							>
								Delete
							</button>
						</div>
					</div>
				</div>
			</div>
		);
	}
}

export default AlarmListPage;
