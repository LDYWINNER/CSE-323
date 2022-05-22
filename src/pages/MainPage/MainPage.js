import React from 'react';
import './MainPage.css';

const MainPage = () => {
	return (
		<>
			<main className="main">
				{' '}
				<div>
					Click the Set Goal button on the header to set goals to start your
					diet management
				</div>
				<div style={{ alignSelf: 'start' }}>
					Click the Alarm button to set and manage alarms
				</div>
				<div>
					Click the Manage button to view nutrients records and add nutrients
				</div>
				<p>
					This is a Diet Assist App to help the users who suddenly gained weight
					and are in need of persistant management
				</p>
			</main>
		</>
	);
};

export default MainPage;
