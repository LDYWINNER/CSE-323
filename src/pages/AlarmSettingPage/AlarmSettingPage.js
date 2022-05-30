import './AlarmSettingPage.css';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

function AlarmSettingPage(alarmSettings, setAlarmSettings) {
	const [hour, setHour] = useState();
	const [minute, setMinute] = useState();
	const [ampm, setAmPm] = useState();
	const [reminder, setReminder] = useState();
	const [title, setTitle] = useState();
	const [days, setDays] = useState([]);
	const [options, setOptions] = useState([]);

	const [hour2, setHour2] = useState();
	const [minute2, setMinute2] = useState();
	const [ampm2, setAmPm2] = useState();
	const [reminder2, setReminder2] = useState();
	const [title2, setTitle2] = useState();
	const [days2, setDays2] = useState([]);
	const [options2, setOptions2] = useState([]);

	const [hour3, setHour3] = useState();
	const [minute3, setMinute3] = useState();
	const [ampm3, setAmPm3] = useState();
	const [reminder3, setReminder3] = useState();
	const [title3, setTitle3] = useState();
	const [days3, setDays3] = useState([]);
	const [options3, setOptions3] = useState([]);

	let location = useLocation();
	let stateFromListPage = location.state;
	let count = stateFromListPage.count;
	let isSetting = stateFromListPage.isSetting;
	let isEdited = stateFromListPage.isEdited;

	const incrementCount = () => {
		count++;
	};

	if (!isSetting) {
		incrementCount();
		isEdited = true;
	}

	console.log(
		'🚀 ~ file: AlarmSettingPage.js ~ line 33 ~ AlarmSettingPage ~ count',
		count
	);
	const onChangeHour = (event) => {
		let inputHour = event.target.value;
		// console.log('counttttttttttttttttt',count);
		// if (count === 1) {
		// console.log('11111111111111');
		setHour(inputHour);
		// } else if (count === 2) {
		// 	console.log('2222222222222');
		// 	setHour2(inputHour);
		// 	console.log(
		// 		'🚀 ~ file: AlarmSettingPage.js ~ line 59 ~ onChangeHour ~ inputHour',
		// 		inputHour
		// 	);
		// } else if (count === 3) {
		// 	setHour3(inputHour);
		// }
	};

	const onChangeMinute = (event) => {
		let inputMinute = event.target.value;
		// TODO add conditions
		// if (count === 1) {
		setMinute(inputMinute);
		// } else if (count === 2) {
		// 	setMinute2(inputMinute);
		// } else if (count === 3) {
		// 	setMinute3(inputMinute);
		// }
	};

	const onChangeAmPm = (event) => {
		let inputAmPm = event.target.value;
		// if (count === 1) {
		setAmPm(inputAmPm);
		// } else if (count === 2) {
		// 	setAmPm2(inputAmPm);
		// } else if (count === 3) {
		// 	setAmPm3(inputAmPm);
		// }
	};

	const onChangeReminder = (event) => {
		let inputReminder = event.target.value;
		setReminder(inputReminder);
	};

	const onChangeTitle = (event) => {
		let inputTitle = event.target.value;
		setTitle(inputTitle);
	};

	const onClickDay = () => {
		const clickedDaysQuery = 'input[name="day"]:checked';
		const clickedDaysElement = document.querySelectorAll(clickedDaysQuery);

		let clickedDays = [];
		let daysCount = 0;
		clickedDaysElement.forEach((el) => {
			clickedDays[daysCount++] = el.value;
		});

		setDays(clickedDays);
	};

	const onClickOption = () => {
		const clickedOptionsQuery = 'input[name="option"]:checked';
		const clickedOptionsElement =
			document.querySelectorAll(clickedOptionsQuery);

		let clickedOptions = [];
		let optionsCount = 0;
		clickedOptionsElement.forEach((el) => {
			clickedOptions[optionsCount++] = el.value;
		});

		setOptions(clickedOptions);
	};

	let alarmSetting = {
		hour: hour,
		minute: minute,
		ampm: ampm,
		reminder: reminder,
		title: title,
		days: days,
		options: options,
	};

	// const addAlarmSetting = () => {
	// 	if (alarmSettings[0]) {
	// 		setAlarmSettings([...alarmSettings, alarmSetting]);
	// 	} else {
	// 		console.log('nooooooooooooo');
	// 		setAlarmSettings([]);
	// 	}
	// };

	// const addAlarmSetting = (alarmSetting) => {
	// 	// if (alarmSettings) {
	// 	// 	setAlarmSettings(alarmSetting);
	// 	// } else {
	// 	// 	setAlarmSettings([...alarmSettings, alarmSetting]);
	// 	// }
	// 	setAlarmSettings(alarmSetting);
	// };

	return (
		<div className="alarm-setting-page">
			<h1 className="setting-title">Alarm Setting</h1>
			<div className="setting-wrapper">
				<div className="setting-top">
					<input type="text" className="hour" onChange={onChangeHour} />
					<div>:</div>
					<input type="text" className="minute" onChange={onChangeMinute} />
					<div className="AMPM-chooser">
						<select className="AMPM-chooser" onChange={onChangeAmPm}>
							<option value=" AM">AM</option>
							<option value=" PM">PM</option>
						</select>
					</div>
					<div>Remind after</div>
					<input type="text" className="reminder" onChange={onChangeReminder} />
					{/* <div>minutes</div> */}
				</div>
				<div className="setting-middle1">
					<div style={{ width: '190px' }}>Alarm Title</div>
					<input
						type="text"
						onChange={onChangeTitle}
						style={{
							width: '100%',
							padding: '8px',
							borderRadius: '5px',
						}}
					/>
				</div>
				<div className="setting-middle2">
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Sun "
							onClick={onClickDay}
						/>
						S
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Mon "
							onClick={onClickDay}
						/>
						M
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Tue "
							onClick={onClickDay}
						/>
						T
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Wed "
							onClick={onClickDay}
						/>
						W
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Thu "
							onClick={onClickDay}
						/>
						T
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Fri "
							onClick={onClickDay}
						/>
						F
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Sat "
							onClick={onClickDay}
						/>
						S
					</div>
				</div>
				<div className="setting-middle3">
					<div className="checkbox option">
						<input
							type="checkbox"
							name="option"
							value="snooze"
							style={{ width: '50px', height: '50px' }}
							onClick={onClickOption}
						/>
						Snooze on Holiday
					</div>
					<div className="checkbox option">
						<input
							type="checkbox"
							name="option"
							value="nutrients"
							style={{ width: '50px', height: '50px' }}
							onClick={onClickOption}
						/>
						Show Nutrients
					</div>
				</div>
				<div className="setting-bottom">
					<Link
						to="/alarmListPage"
						state={{
							hour: hour,
							hour2: hour2,
							minute: minute,
							minute2: minute2,
							ampm: ampm,
							ampm2: ampm2,
							title: title,
							days: days,
							count: count,
							isEdited: isEdited,
						}}
					>
						<button
							className="btn-save-setting"
							// onClick={addAlarmSetting}
						>
							SAVE
						</button>
					</Link>
				</div>
			</div>
		</div>
	);
}

export default AlarmSettingPage;
