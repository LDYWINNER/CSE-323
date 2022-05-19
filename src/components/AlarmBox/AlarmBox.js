import { Link } from 'react-router-dom';

function AlarmBox(alarmSettings) {
	console.log(
		'🚀 ~ file: AlarmBox.js ~ line 4 ~ AlarmBox ~ alarmSettings',
		alarmSettings
	);

	return (
		<div className="alarm-box" id="alarm-box">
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
					// onClick={() => alarm_box.remove()}
				>
					Delete
				</button>
			</div>
		</div>
	);
}
export default AlarmBox;
