import React from 'react';
import { Link } from 'react-router-dom';
import './SetGoalPage.css';

const SetGoalPage = () => {
	return (
		<>
			<div className='setgoalpage__whole'>
				{' '}
                
				<div class="setgoalpage__container">
  					<form>
					  	<h2>User Info</h2>
    					<div class="setgoalpage__row">
      						<div class="setgoalpage__col-half">
        						<h4>Date of Birth</h4>
        						<div class="setgoalpage__input-group">
          							<div class="setgoalpage__col-third">
            							<input type="number" placeholder="DD"/>
          							</div>
          							<div class="setgoalpage__col-third">
            							<input type="number" placeholder="MM"/>
          							</div>
          							<div class="setgoalpage__col-third">
            							<input type="number" placeholder="YYYY"/>
          							</div>
        						</div>
      						</div>
							<div class="setgoalpage__col-half">
        						<h4>Gender</h4>
        						<div class="setgoalpage__input-group">
          							<input id="gender-male" type="radio" name="gender" value="male"/>
          							<label for="gender-male">Male</label>
          							<input id="gender-female" type="radio" name="gender" value="female"/>
          							<label for="gender-female">Female</label>
        						</div>
      						</div>
						</div>
						<div>
      						<div class="setgoalpage__input-group">
							  	<h4>Height</h4>
        						<input type="number" placeholder="Height(cm)"/>
      						</div>
							<h4>Activity Level</h4>
							<div class="setgoalpage__col-half">
        						<div class="setgoalpage__input-group">
          							<select>
            							<option>level1: little or no exercise</option>
            							<option>level2: Exercise 1 ~ 3 times a week</option>
										<option>level3: Exercise 4 ~ 5 times a week</option>
            							<option>level4: Daily exercise</option>
										<option>level5: Intense exercise almost daily</option>
            							<option>level6: Highly intense exercise daily / Related job</option>
          							</select>
        						</div>
      						</div>
						</div>		

						<h2>Set Diet Management Goal</h2>
						<div class="setgoalpage__input-group">
							<h4>Current Weight</h4>
        					<input type="number" placeholder="Current Height(kg)"/>
      					</div>
						<div class="setgoalpage__input-group">
							<h4>Goal Weight</h4>
        					<input type="number" placeholder="Goal Height(kg)"/>
      					</div>
						<div class="setgoalpage__row">
      						<div class="setgoalpage__col-half">
        						<h4>Goal Achievement Period</h4>
        						<div class="setgoalpage__input-group">
          							<div class="setgoalpage__col-third">
            							<input type="number" placeholder="DD"/>
          							</div>
          							<div class="setgoalpage__col-third">
            							<input type="number" placeholder="MM"/>
          							</div>
          							<div class="setgoalpage__col-third">
            							<input type="number" placeholder="YYYY"/>
          							</div>
        						</div>
      						</div>
							
						</div>
    					<div class="setgoalpage__row">
      						<h4>Terms and Conditions</h4>
      						<div class="setgoalpage__input-group">
        						<input id="terms" type="checkbox"/>
        						<label for="terms">I accept the terms and conditions for signing up to this service, and hereby confirm I have read the privacy policy.</label>
      						</div>
    					</div>
  					</form>
					<div>
            			<Link to="/calendarViewPage">
                			<button className='setgoalpage__button'>Submit</button>
            			</Link>
            		</div>
				</div>
			</div>
		</>
	);
};

export default SetGoalPage;
