import './AlarmSettingPage.css';

function AlarmSettingPage() {
	return (
		<div>
			<h1 className="page-title">Alarm Setting</h1>
			<div className="setting-wrapper">
				<div className="setting-top">
					<div>1</div>
					<div>:</div>
					<div>38</div>
					<div className="AMPM-chooser">
						<select className="AMPM-chooser">
							<option value="AM">AM</option>
							<option value="PM">PM</option>
						</select>
					</div>
				</div>
				<div className="setting-middle1"></div>
				<div className="setting-middle2"></div>
				<div className="setting-bottom"></div>
			</div>
		</div>
	);
}

export default AlarmSettingPage;
