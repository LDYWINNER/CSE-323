import { Link } from 'react-router-dom';
function AlarmBox({ count, hour, minute, ampm, title, days }) {
	// function AlarmBox({ setting }) {
	const alarm_box = document.getElementById('alarm-box');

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

	return (
		<div className="alarm-box" id="alarm-box1">
			<div className="list-left">
				<div className="time">
					<div>{hour ? hour : '00 '}</div>
					<div>:</div>
					<div>{minute ? minute : ' 00'}</div>
					<div>{ampm ? ampm : ' AM'}</div>
				</div>
				<div className="btn-on-off">
					<button id="on-off" onClick={handleOnOff}>
						ON
					</button>
				</div>
			</div>
			<div className="list-middle">
				<div className="title">
					<div>{title ? title : ''}</div>
				</div>
				<div className="date">
					<div>{days ? days : 'No days chosen!'}</div>
				</div>
			</div>
			<div className="list-right">
				<Link to="/alarmSettingPage" state={{ count: count, isSetting: true }}>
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
	);
}

export default AlarmBox;
