import { Link } from 'react-router-dom';

function AlarmBox(setting) {
	const alarm_box = document.getElementById('alarm-box');
	console.log('🚀 ~ file: AlarmBox.js ~ line 4 ~ AlarmBox ~ setting', setting);
	console.log('setting hour:     ', setting.hour);

	return (
		<div className="alarm-box" id="alarm-box">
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
					<button className="btn-setting">
						<span className="material-symbols-rounded">settings</span>
					</button>
				</Link>
				<button className="btn-delete" onClick={() => alarm_box.remove()}>
					Delete
				</button>
			</div>
		</div>
	);
}

export default AlarmBox;
