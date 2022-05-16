import { Link } from 'react-router-dom';
import './AlarmListPage.css';

function AlarmListPage() {
	return (
		<div>
			<h1 className="page-title">Alarm List</h1>
			<div id="btn-add-alarm-wrapper">
				<Link to="/alarmSettingPage">
					<button id="btn-add-alarm">Add Alarm</button>
				</Link>
			</div>
			<div className="alarm-list">
				<div className="alarm-box">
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
						<button id="btn-setting">Setting</button>
						<button id="btn-delete">Delete</button>
					</div>
				</div>
				<div className="alarm-box">
					<div className="list-left">
						<div id="time">01:38 PM</div>
						<div id="btn-on-off">
							<button id="btn-on">ON</button>
							<button id="btn-on">OFF</button>
						</div>
					</div>
					<div className="list-middle">
						<div id="title">
							<div>Eat Lunch</div>
						</div>
						<div id="date">
							<div>M W F</div>
						</div>
					</div>
					<div className="list-right">
						<button id="btn-setting">Setting</button>
						<button id="btn-delete">Delete</button>
					</div>
				</div>
				<div className="alarm-box">
					<div className="list-left">
						<div id="time">07:23 PM</div>
						<div id="btn-on-off">
							<button id="btn-on">ON</button>
							<button id="btn-on">OFF</button>
						</div>
					</div>
					<div className="list-middle">
						<div id="title">
							<div>Eat Diner</div>
						</div>
						<div id="date">
							<div>M W F</div>
						</div>
					</div>
					<div className="list-right">
						<button id="btn-setting">Setting</button>
						<button id="btn-delete">Delete</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default AlarmListPage;
