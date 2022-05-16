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
					<div>Reminder</div>
					<div>3</div>
					<div>minutes</div>
				</div>
				<div className="setting-middle1">
					<div style={{ width: '140px' }}>Alarm Title</div>
					<div
						style={{
							backgroundColor: 'white',
							width: '100%',
							padding: '8px',
							borderRadius: '5px',
						}}
					>
						Eat Breakfast
					</div>
				</div>
				<div className="setting-middle2">
					<div>
						<input type="checkbox" value="Sunday" />S
					</div>

					<div>
						<input type="checkbox" value="Monday" />M
					</div>

					<div>
						<input type="checkbox" value="Tuesday" />T
					</div>

					<div>
						<input type="checkbox" value="Wednesday" />W
					</div>

					<div>
						<input type="checkbox" value="Thrusday" />T
					</div>

					<div>
						<input type="checkbox" value="Friday" />F
					</div>

					<div>
						<input type="checkbox" value="Saturday" />S
					</div>

					{/* <div>S</div>
					<div>M</div>
					<div>T</div>
					<div>W</div>
					<div>T</div>
					<div>F</div>
					<div>S</div> */}
				</div>
				<div className="setting-bottom">
					<div>
						<input
							type="checkbox"
							value="snooze"
							style={{ width: '25px', height: '25px' }}
						/>
						Snooze on Holiday
					</div>
					<div>
						<input
							type="checkbox"
							value="nutrients"
							style={{ width: '25px', height: '25px' }}
						/>
						Show Nutrients
					</div>
				</div>
			</div>
		</div>
	);
}

export default AlarmSettingPage;
