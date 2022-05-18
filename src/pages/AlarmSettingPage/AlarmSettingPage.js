import './AlarmSettingPage.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function AlarmSettingPage() {
	const [hour, setHour] = useState();
	const [minute, setMinute] = useState();
	const [ampm, setAmPm] = useState();
	const [reminder, setReminder] = useState();
	const [title, setTitle] = useState();
	const [days, setDays] = useState([]);
	const [options, setOptions] = useState([]);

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

	const onClickDay = (event) => {
		let clickedDays = [...days, event.target.value];
		setDays(clickedDays);
	};

	const onClickOption = (event) => {
		let clickedOptions = [...options, event.target.value];
		setOptions(clickedOptions);
	};

	let alarmSettings = [
		{
			hour: hour,
			minute: minute,
			ampm: ampm,
			reminder: reminder,
			title: title,
			days: days,
			options: options,
		},
	];

	return (
		<div>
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
					<div>Reminder</div>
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
					<div>
						<input type="checkbox" value="Sunday" onClick={onClickDay} />S
					</div>
					<div>
						<input type="checkbox" value="Monday" onClick={onClickDay} />M
					</div>
					<div>
						<input type="checkbox" value="Tuesday" onClick={onClickDay} />T
					</div>
					<div>
						<input type="checkbox" value="Wednesday" onClick={onClickDay} />W
					</div>
					<div>
						<input type="checkbox" value="Thrusday" onClick={onClickDay} />T
					</div>
					<div>
						<input type="checkbox" value="Friday" onClick={onClickDay} />F
					</div>
					<div>
						<input type="checkbox" value="Saturday" onClick={onClickDay} />S
					</div>
				</div>
				<div className="setting-middle3">
					<div>
						<input
							type="checkbox"
							value="snooze"
							style={{ width: '25px', height: '25px' }}
							onClick={onClickOption}
						/>
						Snooze on Holiday
					</div>
					<div>
						<input
							type="checkbox"
							value="nutrients"
							style={{ width: '25px', height: '25px' }}
							onClick={onClickOption}
						/>
						Show Nutrients
					</div>
				</div>
				<div className="setting-bottom">
					{/* <Link to="/alarmListPage"> */}
					{/* <Link
						to={{
							pathname: '/alarmListPage',
							state: {
								hour: hour,
								minute: minute,
								ampm: ampm,
								reminder: reminder,
								title: title,
							},
						}}
					> */}
					{/* <Link
						to="/alarmListPage"
						state={{
							hour: hour,
							minute: minute,
							ampm: ampm,
							reminder: reminder,
							title: title,
						}}
					> */}
					<Link
						to="/alarmListPage"
						state={{
							// hour: hour,
							// minute: minute,
							// ampm: ampm,
							// reminder: reminder,
							// title: title,
							// days: days,
							// options: options,
							// saved: true,
							isSaveClicked: true,
							alarmSettings: alarmSettings,
						}}
					>
						<button className="btn-save-setting">SAVE</button>
					</Link>
				</div>
			</div>
		</div>
	);
}

export default AlarmSettingPage;
