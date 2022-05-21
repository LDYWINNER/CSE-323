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

	let location = useLocation();
	let stateFromListPage = location.state;
	let clickCount = stateFromListPage.count;
	let isSetting = stateFromListPage.isSetting;
	let isEdited = stateFromListPage.isEdited;

	const incrementCount = () => {
		clickCount++;
	};

	if (!isSetting) {
		incrementCount();
		isEdited = true;
	}

	const onChangeHour = (event) => {
		let inputHour = event.target.value;
		setHour(inputHour);
	};
	const onChangeMinute = (event) => {
		let inputMinute = event.target.value;
		setMinute(inputMinute);
	};
	const onChangeAmPm = (event) => {
		let inputAmPm = event.target.value;
		setAmPm(inputAmPm);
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

	const onClickOption = (event) => {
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
			<h1 className="page-title">Alarm Setting</h1>
			<div className="setting-wrapper">
				<div className="setting-top">
					<input type="text" className="hour" onChange={onChangeHour} />
					<div>:</div>
					<input type="text" className="minute" onChange={onChangeMinute} />
					<div className="AMPM-chooser">
						<select className="AMPM-chooser" onChange={onChangeAmPm}>
							<option value="AM">AM</option>
							<option value="PM">PM</option>
						</select>
					</div>
					<div>Remind in</div>
					<input type="text" className="reminder" onChange={onChangeReminder} />
					<div>minutes</div>
				</div>
				<div className="setting-middle1">
					<div style={{ width: '140px' }}>Alarm Title</div>
					<input
						type="text"
						onChange={onChangeTitle}
						style={{
							backgroundColor: 'white',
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
							value="Sunday"
							onClick={onClickDay}
						/>
						S
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Monday"
							onClick={onClickDay}
						/>
						M
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Tuesday"
							onClick={onClickDay}
						/>
						T
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Wednesday"
							onClick={onClickDay}
						/>
						W
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Thrusday"
							onClick={onClickDay}
						/>
						T
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Friday"
							onClick={onClickDay}
						/>
						F
					</div>
					<div className="checkbox">
						<input
							type="checkbox"
							name="day"
							value="Saturday"
							onClick={onClickDay}
						/>
						S
					</div>
				</div>
				<div className="setting-middle3">
					<div
						className="checkbox"
						// style={{
						// 	display: 'flex',
						// 	alignItems: 'center',
						// }}
					>
						<input
							type="checkbox"
							name="option"
							value="snooze"
							style={{ width: '25px', height: '25px' }}
							onClick={onClickOption}
						/>
						Snooze on Holiday
					</div>
					<div
						className="checkbox"
						// style={{
						// 	display: 'flex',
						// 	alignItems: 'center',
						// }}
					>
						<input
							type="checkbox"
							name="option"
							value="nutrients"
							style={{ width: '25px', height: '25px' }}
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
							minute: minute,
							ampm: ampm,
							reminder: reminder,
							title: title,
							days: days,
							options: options,
							// saved: true,
							// isSaveClicked: true,
							// alarmSetting: alarmSetting,
							// alarmSettings: alarmSettings,
							count: clickCount,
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
