import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AlarmBox from '../../components/AlarmBox/AlarmBox';
import './AlarmListPage.css';

function AlarmListPage(alarmSettings, setAlarmSettings) {
	var count = 0;
	console.log(
		'🚀 ~ file: AlarmListPage.js ~ line 10 ~ AlarmListPage ~ count',
		count
	);
	let location = useLocation();
	let stateFromSettingPage = location.state;
	let isEdited = false;
	// let hour;
	if (stateFromSettingPage) {
		count = stateFromSettingPage.count;
		isEdited = stateFromSettingPage.isEdited;
		var hour = stateFromSettingPage.hour;
		var minute = stateFromSettingPage.minute;
		var ampm = stateFromSettingPage.ampm;
		var reminder = stateFromSettingPage.reminder;
		var title = stateFromSettingPage.title;
		var days = stateFromSettingPage.days;
		// var options = stateFromSettingPage.options;
	} else {
		count = 0;
	}

	function alarmOn(event) {
		// const el = event.target;
		// el.setAttribute('style', 'background-color:green');
		document
			.getElementById('alarm-box1')
			.setAttribute('style', 'background-color:rgba(144, 238, 144, 1)');
	}

	function alarmOff(event) {
		// const el = event.target;
		// el.setAttribute('style', 'background-color:green');
		document
			.getElementById('alarm-box1')
			.setAttribute('style', 'background-color:whitesmoke');
	}

	function handleOnOff() {
		let curr = document.getElementById('on-off').innerText;
		if (curr === 'ON') {
			document.getElementById('on-off').innerText = 'OFF';
			document.getElementById('on-off').style.backgroundColor =
				'rgb(216, 223, 212)';
		} else {
			document.getElementById('on-off').innerText = 'ON';
			document.getElementById('on-off').style.backgroundColor =
				'rgba(144, 238, 144, 1)';
		}
	}

	// function printDays(days) {
	// 	let printedDays = '';
	// 	for (let i = 0; i < days.length(); i++) {
	// 		printedDays = printedDays + days[i] + ' ';
	// 	}
	// 	return printedDays;
	// }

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
							<button className="btn-add-alarm">
								<span className="material-symbols-rounded">alarm_add</span>
							</button>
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
					<div className="btn-add-alarm-wrapper">
						<Link to="/alarmSettingPage" state={{ count: count }}>
							<button className="btn-add-alarm">
								<span className="material-symbols-rounded">alarm_add</span>
							</button>
						</Link>
					</div>
				</div>

				<div className="alarm-list">
					<div className="alarm-box" id="alarm-box1">
						<div className="list-left">
							{/* <div id="time">08:17</div> */}
							<div id="time" className="time">
								<div>{hour ? hour : '00 '}</div>
								<div>:</div>
								<div>{minute ? minute : ' 00'}</div>
								<div>{ampm ? ampm : ' AM'}</div>
							</div>
							{/* <div id="time">{isEdited ? editedTime : '08:17'}</div> */}
							<div className="btn-on-off">
								{/* <button id="btn-on" onClick={alarmOn}>
									ON
								</button>
								<button id="btn-on" onClick={alarmOff}>
									OFF
								</button> */}
								<button id="on-off" onClick={handleOnOff}>
									ON
								</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>{title ? title : ''}</div>
							</div>
							<div id="date">
								<div>{days[0] ? days : 'Everyday'}</div>
							</div>
						</div>
						<div className="list-right">
							<Link
								to="/alarmSettingPage"
								state={{ count: count, isSetting: true, isEdited: isEdited }}
							>
								{/* <button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button> */}
								<button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button>
							</Link>
							<button
								className="btn-delete"
								onClick={() => document.getElementById('alarm-box1').remove()}
							>
								<span className="material-symbols-rounded">delete</span>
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
					<div className="btn-add-alarm-wrapper">
						<Link to="/alarmSettingPage" state={{ count: count }}>
							<button className="btn-add-alarm">
								<span className="material-symbols-rounded">alarm_add</span>
							</button>
						</Link>
					</div>
				</div>

				<div className="alarm-list">
					<div className="alarm-box" id="alarm-box1">
						<div className="list-left">
							{/* <div id="time">08:17</div> */}
							<div id="time" className="time">
								<div>{hour ? hour : '00 '}</div>
								<div>:</div>
								<div>{minute ? minute : ' 00'}</div>
								<div>{ampm ? ampm : ' AM'}</div>
							</div>
							{/* <div id="time">{isEdited ? editedTime : '08:17'}</div> */}
							<div className="btn-on-off">
								{/* <button id="btn-on" onClick={alarmOn}>
									ON
								</button>
								<button id="btn-on" onClick={alarmOff}>
									OFF
								</button> */}
								<button id="on-off" onClick={handleOnOff}>
									ON
								</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>{title ? title : ''}</div>
							</div>
							<div id="date">
								<div>{days[0] ? days : 'Everyday'}</div>
							</div>
						</div>
						<div className="list-right">
							<Link
								to="/alarmSettingPage"
								state={{ count: count, isSetting: true, isEdited: isEdited }}
							>
								{/* <button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button> */}
								<button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button>
							</Link>
							<button
								className="btn-delete"
								onClick={() => document.getElementById('alarm-box1').remove()}
							>
								<span className="material-symbols-rounded">delete</span>
							</button>
						</div>
					</div>

					<div className="alarm-box" id="alarm-box2">
						<div className="list-left">
							{/* <div id="time">08:17</div> */}
							<div id="time" className="time">
								<div>{hour ? hour : '00 '}</div>
								<div>:</div>
								<div>{minute ? minute : ' 00'}</div>
								<div>{ampm ? ampm : ' AM'}</div>
							</div>
							{/* <div id="time">{isEdited ? editedTime : '08:17'}</div> */}
							<div className="btn-on-off">
								{/* <button id="btn-on" onClick={alarmOn}>
									ON
								</button>
								<button id="btn-on" onClick={alarmOff}>
									OFF
								</button> */}
								<button id="on-off" onClick={handleOnOff}>
									ON
								</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>{title ? title : ''}</div>
							</div>
							<div id="date">
								<div>{days[0] ? days : 'Everyday'}</div>
							</div>
						</div>
						<div className="list-right">
							<Link
								to="/alarmSettingPage"
								state={{ count: count, isSetting: true, isEdited: isEdited }}
							>
								{/* <button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button> */}
								<button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button>
							</Link>
							<button
								className="btn-delete"
								onClick={() => document.getElementById('alarm-box1').remove()}
							>
								<span className="material-symbols-rounded">delete</span>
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
					<div className="btn-add-alarm-wrapper">
						<Link to="/alarmSettingPage" state={{ count: count }}>
							<button className="btn-add-alarm">
								<span className="material-symbols-rounded">alarm_add</span>
							</button>
						</Link>
					</div>
				</div>

				<div className="alarm-list">
					<div className="alarm-box" id="alarm-box1">
						<div className="list-left">
							{/* <div id="time">08:17</div> */}
							<div id="time" className="time">
								<div>{hour ? hour : '00 '}</div>
								<div>:</div>
								<div>{minute ? minute : ' 00'}</div>
								<div>{ampm ? ampm : ' AM'}</div>
							</div>
							{/* <div id="time">{isEdited ? editedTime : '08:17'}</div> */}
							<div className="btn-on-off">
								{/* <button id="btn-on" onClick={alarmOn}>
									ON
								</button>
								<button id="btn-on" onClick={alarmOff}>
									OFF
								</button> */}
								<button id="on-off" onClick={handleOnOff}>
									ON
								</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>{title ? title : ''}</div>
							</div>
							<div id="date">
								<div>{days[0] ? days : 'Everyday'}</div>
							</div>
						</div>
						<div className="list-right">
							<Link
								to="/alarmSettingPage"
								state={{ count: count, isSetting: true, isEdited: isEdited }}
							>
								{/* <button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button> */}
								<button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button>
							</Link>
							<button
								className="btn-delete"
								onClick={() => document.getElementById('alarm-box1').remove()}
							>
								<span className="material-symbols-rounded">delete</span>
							</button>
						</div>
					</div>

					<div className="alarm-box" id="alarm-box2">
						<div className="list-left">
							{/* <div id="time">08:17</div> */}
							<div id="time" className="time">
								<div>{hour ? hour : '00 '}</div>
								<div>:</div>
								<div>{minute ? minute : ' 00'}</div>
								<div>{ampm ? ampm : ' AM'}</div>
							</div>
							{/* <div id="time">{isEdited ? editedTime : '08:17'}</div> */}
							<div className="btn-on-off">
								{/* <button id="btn-on" onClick={alarmOn}>
									ON
								</button>
								<button id="btn-on" onClick={alarmOff}>
									OFF
								</button> */}
								<button id="on-off" onClick={handleOnOff}>
									ON
								</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>{title ? title : ''}</div>
							</div>
							<div id="date">
								<div>{days[0] ? days : 'Everyday'}</div>
							</div>
						</div>
						<div className="list-right">
							<Link
								to="/alarmSettingPage"
								state={{ count: count, isSetting: true, isEdited: isEdited }}
							>
								{/* <button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button> */}
								<button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button>
							</Link>
							<button
								className="btn-delete"
								onClick={() => document.getElementById('alarm-box1').remove()}
							>
								<span className="material-symbols-rounded">delete</span>
							</button>
						</div>
					</div>

					<div className="alarm-box" id="alarm-box3">
						<div className="list-left">
							{/* <div id="time">08:17</div> */}
							<div id="time" className="time">
								<div>{hour ? hour : '00 '}</div>
								<div>:</div>
								<div>{minute ? minute : ' 00'}</div>
								<div>{ampm ? ampm : ' AM'}</div>
							</div>
							{/* <div id="time">{isEdited ? editedTime : '08:17'}</div> */}
							<div className="btn-on-off">
								{/* <button id="btn-on" onClick={alarmOn}>
									ON
								</button>
								<button id="btn-on" onClick={alarmOff}>
									OFF
								</button> */}
								<button id="on-off" onClick={handleOnOff}>
									ON
								</button>
							</div>
						</div>
						<div className="list-middle">
							<div id="title">
								<div>{title ? title : ''}</div>
							</div>
							<div id="date">
								<div>{days[0] ? days : 'Everyday'}</div>
							</div>
						</div>
						<div className="list-right">
							<Link
								to="/alarmSettingPage"
								state={{ count: count, isSetting: true, isEdited: isEdited }}
							>
								{/* <button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button> */}
								<button className="btn-setting">
									<span className="material-symbols-rounded">settings</span>
								</button>
							</Link>
							<button
								className="btn-delete"
								onClick={() => document.getElementById('alarm-box1').remove()}
							>
								<span className="material-symbols-rounded">delete</span>
							</button>
						</div>
					</div>
				</div>
			</div>
		);
	}
}

export default AlarmListPage;
