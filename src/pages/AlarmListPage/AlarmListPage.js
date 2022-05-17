import { Link, useLocation } from 'react-router-dom';
import './AlarmListPage.css';

function AlarmListPage() {
	// const data = location.state.data;
	const alarm_box = document.getElementById('alarm-box');
	let location = useLocation();
	let data = location.state;
	console.log(data);
	// data.handleAddAlarm();
	// console.log(data.hour);

	return (
		<div className="alarm-list-page-wrapper">
			<h1 className="page-title">Alarm List</h1>
			<div id="btn-add-alarm-wrapper">
				<Link to="/alarmSettingPage">
					<button id="btn-add-alarm">Add Alarm</button>
				</Link>
			</div>

			<div className="alarm-list">
				<div id="alarm-box">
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
						<button id="btn-delete" onClick={() => alarm_box.remove()}>
							Delete
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default AlarmListPage;
