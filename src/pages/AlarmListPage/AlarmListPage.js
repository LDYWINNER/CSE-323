import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AlarmBox from '../../components/AlarmBox/AlarmBox';
import './AlarmListPage.css';

function AlarmListPage({ alarmSettings, setAlarmSettings }) {
	// const [alarmSettings, setAlarmSettings] = useState([
	// 	{
	// 		hour: '7',
	// 		minute: '30',
	// 		ampm: 'AM',
	// 		title: 'Eat Breakfast',
	// 		days: ['Mon Wed Fri '],
	// 	},
	// 	{
	// 		hour: '12',
	// 		minute: '30',
	// 		ampm: 'PM',
	// 		title: 'Eat Lunch',
	// 		days: ['Mon Wed Fri '],
	// 	},
	// ]);
	console.log(
		'🚀 ~ file: AlarmListPage.js ~ line 8 ~ AlarmListPage ~ alarmSettings',
		alarmSettings
	);
	var count = 0;
	let location = useLocation();
	let stateFromSettingPage = location.state;

	// REVIEW below is logged twice in the consol and I don't know why???
	console.table('stateFromSettingPage: ', stateFromSettingPage);
	// console.table(alarmSettings);

	if (stateFromSettingPage) {
		count = stateFromSettingPage.count;
		var hour = stateFromSettingPage.hour;
		// var hour2 = stateFromSettingPage.hour2;
		var minute = stateFromSettingPage.minute;
		// var minute2 = stateFromSettingPage.minute2;
		var ampm = stateFromSettingPage.ampm;
		// var ampm2 = stateFromSettingPage.ampm2;
		var title = stateFromSettingPage.title;
		// var title2 = stateFromSettingPage.title2;
		var days = stateFromSettingPage.days;

		const newAlarmSetting = {
			hour: hour,
			minute: minute,
			ampm: ampm,
			title: title,
			days: days,
		};
		console.log(
			'🚀 ~ file: AlarmListPage.js ~ line 54 ~ AlarmListPage ~ newAlarmSetting',
			newAlarmSetting
		);

		// FIXME keep rendering infinitely at the moment
		setAlarmSettings([...alarmSettings, newAlarmSetting]);
	} else {
		count = 0;
	}

	var alarmSetting = [
		{
			hour: '7',
			minute: '30',
			ampm: 'AM',
			title: 'Eat Breakfast',
			days: ['Mon Wed Fri '],
		},
		{
			hour: '12',
			minute: '30',
			ampm: 'PM',
			title: 'Eat Lunch',
			days: ['Mon Wed Fri '],
		},
		{
			hour: '6',
			minute: '30',
			ampm: 'PM',
			title: 'Eat Dinner',
			days: ['Mon Wed Fri '],
		},
	];

	// function handleOnOff() {
	// 	let curr = document.getElementById('on-off').innerText;
	// 	if (curr === 'ON') {
	// 		document.getElementById('on-off').innerText = 'OFF';
	// 		document.getElementById('on-off').style.backgroundColor =
	// 			'rgb(216, 223, 212)';
	// 	} else {
	// 		document.getElementById('on-off').innerText = 'ON';
	// 		document.getElementById('on-off').style.backgroundColor =
	// 			'rgba(144, 238, 144, 1)';
	// 	}
	// }

	// if (count === 0) {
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

			<div className="alarm-list" id="alarm-list">
				<p className="empty-list">Click the Add Alarm icon to add the alarm</p>
				{alarmSettings.map((setting, i) => {
					return (
						<AlarmBox
							key={i}
							count={count}
							hour={setting.hour}
							minute={setting.minute}
							ampm={setting.ampm}
							title={setting.title}
							days={setting.days}
						/>
					);
				})}
			</div>
		</div>
	);
	// }

	// if (count === 1) {
	// 	return (
	// 		<div className="alarm-list-page-wrapper">
	// 			<div className="page-header">
	// 				<h1 className="page-title">Alarm List</h1>
	// 				<div className="btn-add-alarm-wrapper">
	// 					<Link to="/alarmSettingPage" state={{ count: count }}>
	// 						<button className="btn-add-alarm">
	// 							<span className="material-symbols-rounded">alarm_add</span>
	// 						</button>
	// 					</Link>
	// 				</div>
	// 			</div>
	// 			mapSetting();
	// 			{/* <AlarmBox
	// 				count={count}
	// 				hour={hour}
	// 				minute={minute}
	// 				ampm={ampm}
	// 				title={title}
	// 				days={days}
	// 			/> */}
	// 		</div>
	// 	);
	// }

	// if (count === 2) {
	// 	return (
	// 		<div className="alarm-list-page-wrapper">
	// 			<div className="page-header">
	// 				<h1 className="page-title">Alarm List</h1>
	// 				<div className="btn-add-alarm-wrapper">
	// 					<Link to="/alarmSettingPage" state={{ count: count }}>
	// 						<button className="btn-add-alarm">
	// 							<span className="material-symbols-rounded">alarm_add</span>
	// 						</button>
	// 					</Link>
	// 				</div>
	// 			</div>

	// 			<div className="alarm-list">
	// 				<div className="alarm-box" id="alarm-box1">
	// 					<div className="list-left">
	// 						{/* <div id="time">08:17</div> */}
	// 						<div id="time" className="time">
	// 							<div>{hour2 ? hour : '07 '}</div>
	// 							<div>:</div>
	// 							<div>{minute2 ? minute : ' 30'}</div>
	// 							<div>{ampm2 ? ampm : ' AM'}</div>
	// 						</div>
	// 						<div className="btn-on-off">
	// 							{/* <button id="btn-on" onClick={alarmOn}>
	// 								ON
	// 							</button>
	// 							<button id="btn-on" onClick={alarmOff}>
	// 								OFF
	// 							</button> */}
	// 							<button id="on-off" onClick={handleOnOff}>
	// 								ON
	// 							</button>
	// 						</div>
	// 					</div>
	// 					<div className="list-middle">
	// 						<div id="title">
	// 							<div>{title2 ? title : 'Eat Breakfast'}</div>
	// 						</div>
	// 						<div id="date">
	// 							<div>{days[0] ? days : 'Mon Wed Fri'}</div>
	// 						</div>
	// 					</div>
	// 					<div className="list-right">
	// 						<Link
	// 							to="/alarmSettingPage"
	// 							state={{ count: count, isSetting: true }}
	// 						>
	// 							{/* <button className="btn-setting">
	// 								<span className="material-symbols-rounded">settings</span>
	// 							</button> */}
	// 							<button className="btn-setting">
	// 								<span className="material-symbols-rounded">settings</span>
	// 							</button>
	// 						</Link>
	// 						<button
	// 							className="btn-delete"
	// 							onClick={() => document.getElementById('alarm-box1').remove()}
	// 						>
	// 							<span className="material-symbols-rounded">delete</span>
	// 						</button>
	// 					</div>
	// 				</div>

	// 				<div className="alarm-box" id="alarm-box2">
	// 					<div className="list-left">
	// 						{/* <div id="time">08:17</div> */}
	// 						<div id="time" className="time">
	// 							<div>{hour ? hour : '00 '}</div>
	// 							<div>:</div>
	// 							<div>{minute ? minute : ' 00'}</div>
	// 							<div>{ampm ? ampm : ' AM'}</div>
	// 						</div>
	// 						<div className="btn-on-off">
	// 							{/* <button id="btn-on" onClick={alarmOn}>
	// 								ON
	// 							</button>
	// 							<button id="btn-on" onClick={alarmOff}>
	// 								OFF
	// 							</button> */}
	// 							<button id="on-off" onClick={handleOnOff}>
	// 								ON
	// 							</button>
	// 						</div>
	// 					</div>
	// 					<div className="list-middle">
	// 						<div id="title">
	// 							<div>{title ? title : ''}</div>
	// 						</div>
	// 						<div id="date">
	// 							<div>{days[0] ? days : 'Everyday'}</div>
	// 						</div>
	// 					</div>
	// 					<div className="list-right">
	// 						<Link
	// 							to="/alarmSettingPage"
	// 							state={{ count: count, isSetting: true }}
	// 						>
	// 							{/* <button className="btn-setting">
	// 								<span className="material-symbols-rounded">settings</span>
	// 							</button> */}
	// 							<button className="btn-setting">
	// 								<span className="material-symbols-rounded">settings</span>
	// 							</button>
	// 						</Link>
	// 						<button
	// 							className="btn-delete"
	// 							onClick={() => document.getElementById('alarm-box2').remove()}
	// 						>
	// 							<span className="material-symbols-rounded">delete</span>
	// 						</button>
	// 					</div>
	// 				</div>
	// 			</div>
	// 		</div>
	// 	);
	// }

	// if (count === 3) {
	// 	return (
	// 		<div className="alarm-list-page-wrapper">
	// 			<div className="page-header">
	// 				<h1 className="page-title">Alarm List</h1>
	// 				<div className="btn-add-alarm-wrapper">
	// 					<Link to="/alarmSettingPage" state={{ count: count }}>
	// 						<button className="btn-add-alarm">
	// 							<span className="material-symbols-rounded">alarm_add</span>
	// 						</button>
	// 					</Link>
	// 				</div>
	// 			</div>

	// 			<div className="alarm-list">
	// 				<div className="alarm-box" id="alarm-box1">
	// 					<div className="list-left">
	// 						{/* <div id="time">08:17</div> */}
	// 						<div id="time" className="time">
	// 							<div>{hour ? hour : '00 '}</div>
	// 							<div>:</div>
	// 							<div>{minute ? minute : ' 00'}</div>
	// 							<div>{ampm ? ampm : ' AM'}</div>
	// 						</div>
	// 						<div className="btn-on-off">
	// 							{/* <button id="btn-on" onClick={alarmOn}>
	// 								ON
	// 							</button>
	// 							<button id="btn-on" onClick={alarmOff}>
	// 								OFF
	// 							</button> */}
	// 							<button id="on-off" onClick={handleOnOff}>
	// 								ON
	// 							</button>
	// 						</div>
	// 					</div>
	// 					<div className="list-middle">
	// 						<div id="title">
	// 							<div>{title ? title : ''}</div>
	// 						</div>
	// 						<div id="date">
	// 							<div>{days[0] ? days : 'Everyday'}</div>
	// 						</div>
	// 					</div>
	// 					<div className="list-right">
	// 						<Link
	// 							to="/alarmSettingPage"
	// 							state={{ count: count, isSetting: true }}
	// 						>
	// 							{/* <button className="btn-setting">
	// 								<span className="material-symbols-rounded">settings</span>
	// 							</button> */}
	// 							<button className="btn-setting">
	// 								<span className="material-symbols-rounded">settings</span>
	// 							</button>
	// 						</Link>
	// 						<button
	// 							className="btn-delete"
	// 							onClick={() => document.getElementById('alarm-box1').remove()}
	// 						>
	// 							<span className="material-symbols-rounded">delete</span>
	// 						</button>
	// 					</div>
	// 				</div>

	// 				<div className="alarm-box" id="alarm-box2">
	// 					<div className="list-left">
	// 						{/* <div id="time">08:17</div> */}
	// 						<div id="time" className="time">
	// 							<div>{hour ? hour : '00 '}</div>
	// 							<div>:</div>
	// 							<div>{minute ? minute : ' 00'}</div>
	// 							<div>{ampm ? ampm : ' AM'}</div>
	// 						</div>
	// 						<div className="btn-on-off">
	// 							{/* <button id="btn-on" onClick={alarmOn}>
	// 								ON
	// 							</button>
	// 							<button id="btn-on" onClick={alarmOff}>
	// 								OFF
	// 							</button> */}
	// 							<button id="on-off" onClick={handleOnOff}>
	// 								ON
	// 							</button>
	// 						</div>
	// 					</div>
	// 					<div className="list-middle">
	// 						<div id="title">
	// 							<div>{title ? title : ''}</div>
	// 						</div>
	// 						<div id="date">
	// 							<div>{days[0] ? days : 'Everyday'}</div>
	// 						</div>
	// 					</div>
	// 					<div className="list-right">
	// 						<Link
	// 							to="/alarmSettingPage"
	// 							state={{ count: count, isSetting: true }}
	// 						>
	// 							{/* <button className="btn-setting">
	// 								<span className="material-symbols-rounded">settings</span>
	// 							</button> */}
	// 							<button className="btn-setting">
	// 								<span className="material-symbols-rounded">settings</span>
	// 							</button>
	// 						</Link>
	// 						<button
	// 							className="btn-delete"
	// 							onClick={() => document.getElementById('alarm-box2').remove()}
	// 						>
	// 							<span className="material-symbols-rounded">delete</span>
	// 						</button>
	// 					</div>
	// 				</div>

	// 				<div className="alarm-box" id="alarm-box3">
	// 					<div className="list-left">
	// 						{/* <div id="time">08:17</div> */}
	// 						<div id="time" className="time">
	// 							<div>{hour ? hour : '00 '}</div>
	// 							<div>:</div>
	// 							<div>{minute ? minute : ' 00'}</div>
	// 							<div>{ampm ? ampm : ' AM'}</div>
	// 						</div>
	// 						<div className="btn-on-off">
	// 							{/* <button id="btn-on" onClick={alarmOn}>
	// 								ON
	// 							</button>
	// 							<button id="btn-on" onClick={alarmOff}>
	// 								OFF
	// 							</button> */}
	// 							<button id="on-off" onClick={handleOnOff}>
	// 								ON
	// 							</button>
	// 						</div>
	// 					</div>
	// 					<div className="list-middle">
	// 						<div id="title">
	// 							<div>{title ? title : ''}</div>
	// 						</div>
	// 						<div id="date">
	// 							<div>{days[0] ? days : 'Everyday'}</div>
	// 						</div>
	// 					</div>
	// 					<div className="list-right">
	// 						<Link
	// 							to="/alarmSettingPage"
	// 							state={{ count: count, isSetting: true }}
	// 						>
	// 							{/* <button className="btn-setting">
	// 								<span className="material-symbols-rounded">settings</span>
	// 							</button> */}
	// 							<button className="btn-setting">
	// 								<span className="material-symbols-rounded">settings</span>
	// 							</button>
	// 						</Link>
	// 						<button
	// 							className="btn-delete"
	// 							onClick={() => document.getElementById('alarm-box3').remove()}
	// 						>
	// 							<span className="material-symbols-rounded">delete</span>
	// 						</button>
	// 					</div>
	// 				</div>
	// 			</div>
	// 		</div>
	// 	);
	// }
}

export default AlarmListPage;
