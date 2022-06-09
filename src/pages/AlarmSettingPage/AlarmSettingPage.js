import './AlarmSettingPage.css';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

function AlarmSettingPage({ alarmSettings, setAlarmSettings }) {
	const [hour, setHour] = useState();
	const [minute, setMinute] = useState();
	const [ampm, setAmPm] = useState();
	const [reminder, setReminder] = useState();
	const [title, setTitle] = useState();
	const [days, setDays] = useState([]);
	const [options, setOptions] = useState([]);
	const { id } = useParams();
	console.log(
		'🚀 ~ file: AlarmSettingPage.js ~ line 14 ~ AlarmSettingPage ~ id',
		id
	);

	let location = useLocation();
	let stateFromListPage = location.state;
	let count = stateFromListPage.count;
	let isSetting = stateFromListPage.isSetting;

	const incrementCount = () => {
		count++;
	};

	const editAlarmSetting = () => {
		let editedSettings = alarmSettings;
		editedSettings[Number(id)] = alarmSetting;
		setAlarmSettings(editedSettings);
	};

	if (!isSetting) {
		incrementCount();
	}

	const loadData = () => {
		if (Number(id) !== -1) {
			const data = alarmSettings[id];
			setHour(data.hour);
			setMinute(data.minute);
			setAmPm(data.ampm);
			setReminder(data.reminder);
			setTitle(data.title);
		}
	};

	useEffect(() => {
		loadData();
	}, [id]);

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

	const addAlarmSetting = () => {
		if (hour && minute) {
			setAlarmSettings([...alarmSettings, alarmSetting]);
		}
		// FIXME when click OK it returns to the AlarmList page, make it stay at the same page
		// else {
		// 	alert('Please enter hour and minute');
		// }
	};

	return (
		<>
			{Number(id) === -1 ? (
				<div className="alarm-setting-page">
					<div className="header-wrapper">
						<Link to="/alarmListPage">
							<button className="btn-return">
								<span className="material-symbols-rounded">arrow_back</span>
							</button>
						</Link>
						<h1 className="page-title">Alarm Setting</h1>
					</div>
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
							<div>Ring again in</div>
							<input
								type="text"
								className="reminder"
								onChange={onChangeReminder}
							/>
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
							<div className="checkbox">
								<input
									type="checkbox"
									name="option"
									value="snooze"
									style={{ width: '50px', height: '50px' }}
									onClick={onClickOption}
								/>
								Snooze on Holiday
							</div>
							<div className="checkbox">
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
									count: count,
								}}
							>
								<button
									className={
										hour && minute
											? 'btn-save-setting'
											: 'btn-save-setting-disabled'
									}
									onClick={addAlarmSetting}
								>
									ADD
								</button>
							</Link>
						</div>
					</div>
				</div>
			) : (
				<div className="alarm-setting-page">
					<div className="header-wrapper">
						<Link to="/alarmListPage">
							<button className="btn-return">
								<span className="material-symbols-rounded">arrow_back</span>
							</button>
						</Link>
						<h1 className="page-title">Alarm Setting</h1>
					</div>
					<div className="setting-wrapper">
						<div className="setting-top">
							<input
								type="text"
								className="hour"
								value={hour}
								onChange={onChangeHour}
							/>
							<div>:</div>
							<input
								type="text"
								className="minute"
								value={minute}
								onChange={onChangeMinute}
							/>
							<div className="AMPM-chooser">
								<select
									className="AMPM-chooser"
									value={ampm}
									onChange={onChangeAmPm}
								>
									<option value=" AM">AM</option>
									<option value=" PM">PM</option>
								</select>
							</div>
							<div>Ring again in</div>
							<input
								type="text"
								value={reminder}
								className="reminder"
								onChange={onChangeReminder}
							/>
						</div>
						<div className="setting-middle1">
							<div style={{ width: '190px' }}>Alarm Title</div>
							<input
								type="text"
								value={title}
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
							<div className="checkbox">
								<input
									type="checkbox"
									name="option"
									value="snooze"
									style={{ width: '50px', height: '50px' }}
									onClick={onClickOption}
								/>
								Snooze on Holiday
							</div>
							<div className="checkbox">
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
									count: count,
								}}
							>
								<button
									className={
										hour && minute
											? 'btn-save-setting'
											: 'btn-save-setting-disabled'
									}
									onClick={editAlarmSetting}
								>
									SAVE
								</button>
							</Link>
						</div>
					</div>
				</div>
			)}
		</>
	);
}

export default AlarmSettingPage;
