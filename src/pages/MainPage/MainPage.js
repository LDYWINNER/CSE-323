import React from 'react';
import './MainPage.css';

const MainPage = () => {
	return (
		<>
			<main className="main">
				<p>Have you gained weight during the COVID?</p>
				<p>Use our web to efficiently manage your diet!</p>
				<p>Follow the instructions to begin your management</p>
				<div className="main-instructions">
					<div className="instruction">
						Click the Set Goal button on the header to set goals to start your
						diet management
					</div>
					<div className="instruction">
						Click the Alarm button to set and manage alarms
					</div>
					<div className="instruction">
						Click the Manage button to view nutrients records and add nutrients
					</div>
				</div>
				<div className='about-section'>
					<h1>About Us Page</h1>
					<p>Some text about who we are and what we do.</p>
					<p>Resize the browser window to see that this page is responsive by the way.</p>
				</div>

				<h2 style="text-align:center">Our Team</h2>
				<div class="row">
					<div class="column">
						<div class="card">
							<img src="/w3images/team1.jpg" alt="Jane" style="width:100%" />
							<div class="container">
								<h2>Jane Doe</h2>
								<p class="title">CEO & Founder</p>
								<p>Some text that describes me lorem ipsum ipsum lorem.</p>
								<p>jane@example.com</p>
								<p><button class="button">Github</button></p>
							</div>
						</div>
					</div>

					<div class="column">
						<div class="card">
							<img src="/w3images/team2.jpg" alt="Mike" style="width:100%" />
							<div class="container">
								<h2>Mike Ross</h2>
								<p class="title">Art Director</p>
								<p>Some text that describes me lorem ipsum ipsum lorem.</p>
								<p>mike@example.com</p>
								<p><button class="button">Github</button></p>
							</div>
						</div>
					</div>

					<div class="column">
						<div class="card">
							<img src="/w3images/team3.jpg" alt="John" style="width:100%" />
							<div class="container">
								<h2>John Doe</h2>
								<p class="title">Designer</p>
								<p>Some text that describes me lorem ipsum ipsum lorem.</p>
								<p>john@example.com</p>
								<p><button class="button">Github</button></p>
							</div>
						</div>
					</div>
				</div>
			</main>
		</>
	);
};

export default MainPage;
