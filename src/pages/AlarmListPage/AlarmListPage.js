import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AlarmBox from '../../components/AlarmBox/AlarmBox';
import './AlarmListPage.css';

function AlarmListPage(alarmSettings, setAlarmSettings) {
	var count = 0;
	let location = useLocation();
	let stateFromSettingPage = location.state;

	var alarmSetting = [
		{
			hour: '4',
			minute: '45',
			ampm: 'pm',
			title: 'test title',
			days: ['Mon Wed Fri '],
		},
	];

	if (stateFromSettingPage) {
		count = stateFromSettingPage.count;
		var hour = stateFromSettingPage.hour;
		var hour2 = stateFromSettingPage.hour2;
		var minute = stateFromSettingPage.minute;
		var minute2 = stateFromSettingPage.minute2;
		var ampm = stateFromSettingPage.ampm;
		var ampm2 = stateFromSettingPage.ampm2;
		var title = stateFromSettingPage.title;
		var title2 = stateFromSettingPage.title2;
		var days = stateFromSettingPage.days;
	} else {
		count = 0;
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

	// REVIEW below is logged twice in the consol and I don't know why???
	console.table(stateFromSettingPage);
	// console.table(alarmSettings);

	// useEffect(() => {
	// 	mapSetting();
	// }, []);

	const mapSetting = () => {
		// FIXME: <AlamrBox /> 에 데이터 넘겨주면서 렌더링하기
		// if (stateFromSettingPage) {
		// 	console.log('stateFromSettingPage exists!');
		// 	return <AlarmBox setting={stateFromSettingPage.alarmSetting} />;
		// } else {
		// 	console.log('stateFromSettingPage does NOT exists!');
		// }
		alarmSetting.map((setting) => {
			<AlarmBox setting={setting} />;
		});
	};

	const alarm_list = document.getElementById('alarm-list');

	// const renderAlarmBox = () => {
	// 	const alarm_box = document.createElement('div');
	// 	alarm_box.className = 'alarm-box';
	// 	alarm_box.id = 'alarm-box';

	// 	const list_left = document.createElement('div');
	// 	list_left.className = 'list-left';
	// 	const time = document.createElement('div');
	// 	time.className = 'time';
	// 	const hour_div = document.createElement('div');
	// 	hour_div.innerText = hour;
	// 	const colon_div = document.createElement('div');
	// 	colon_div.innerText = ':';
	// 	const minute_div = document.createElement('div');
	// 	minute_div.innerText = minute;
	// 	const ampm_div = document.createElement('div');
	// 	ampm_div.innerText = reminder;
	// 	const btn_on_off = document.createElement('div');
	// 	btn_on_off.className = 'btn-on-off';
	// 	const on_off = document.createElement('button');
	// 	on_off.className = 'on-off';
	// 	list_left.appendChild(time);
	// 	time.appendChild(hour_div);
	// 	time.appendChild(colon_div);
	// 	time.appendChild(minute_div);
	// 	time.appendChild(ampm_div);
	// 	list_left.appendChild(btn_on_off);
	// 	btn_on_off.appendChild(on_off);

	// 	const list_middle = document.createElement('div');
	// 	list_left.className = 'list-middle';
	// 	const alarm_title = document.createElement('div');
	// 	alarm_title.className = 'alarm-title';
	// 	const title_div = document.createElement('div');
	// 	const date = document.createElement('div');
	// 	date.className = 'date';
	// 	const date_div = document.createElement('div');
	// 	date_div.innerText = days[0] ? days : '';
	// 	list_middle.appendChild(alarm_title);
	// 	alarm_title.appendChild(title_div);
	// 	list_middle.appendChild(date);
	// 	date.appendChild(date_div);

	// 	const list_right = document.createElement('div');
	// 	list_right.className = 'list-right';
	// 	const btn_setting = document.createElement('button');
	// 	btn_setting.className = 'btn-setting';
	// 	// TODO add icon and <Link>

	// 	alarm_list.append(alarm_box);
	// 	alarm_box.appendChild(list_left);
	// 	alarm_box.appendChild(list_middle);
	// 	alarm_box.appendChild(list_right);
	// };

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
				{alarmSetting.map((setting) => {
					return (
						<AlarmBox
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
