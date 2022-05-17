import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
	return (
		<>
			<header className="header">
				<Link to="/">
					<div className="header__title">DAA</div>
				</Link>
				<div className="header_menu">
					<Link to="/calorieIntakePage">
						<button>Calculate</button>
					</Link>
					<Link to="/alarmListPage">
						<button>Alarm</button>
					</Link>
					<Link to="/">
						<button>Manage</button>
					</Link>
				</div>
			</header>
		</>
	);
};

export default Header;
