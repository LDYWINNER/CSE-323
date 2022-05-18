import React from "react";
import { Link } from "react-router-dom";
import "./CalendarViewPage.css";

const CalendarViewPage = () => {
  return (
    <>
      <div>
        {" "}
        <div className="calendar__name">Kuhn's Diet Manage Process</div>
        <div className="calendar">
          <div className="calendar__opts">
            <select
              className="calendar__month select__button__style select__style"
              id="calendar__month"
            >
              <option>Jan</option>
              <option>Feb</option>
              <option>Mar</option>
              <option>Apr</option>
              <option selected>May</option>
              <option>Jun</option>
              <option>Jul</option>
              <option>Aug</option>
              <option>Sep</option>
              <option>Oct</option>
              <option>Nov</option>
              <option>Dec</option>
            </select>

            <select
              name="calendar__year"
              className="select__button__style select__style"
              id="calendar__year"
            >
              <option>2019</option>
              <option>2020</option>
              <option>2021</option>
              <option selected>2022</option>
            </select>
          </div>

          <div class="calendar__body">
            <div class="calendar__days">
              <div>M</div>
              <div>T</div>
              <div>W</div>
              <div>T</div>
              <div>F</div>
              <div>S</div>
              <div>S</div>
            </div>

            <div class="calendar__dates">
              <div class="calendar__date calendar__date--grey">
                <span>27</span>
              </div>
              <div class="calendar__date calendar__date--grey">
                <span>28</span>
              </div>
              <div class="calendar__date calendar__date--grey">
                <span>29</span>
              </div>
              <div class="calendar__date calendar__date--grey">
                <span>30</span>
              </div>
              <div class="calendar__date calendar__date--selected calendar__date--first-date calendar__date--range-start">
                <span>1</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>2</span>
              </div>
              <div class="calendar__date calendar__date--selected calendar__date--last-date">
                <span>3</span>
              </div>
              <div class="calendar__date calendar__date--selected calendar__date--first-date">
                <span>4</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>5</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>6</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>7</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>8</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>9</span>
              </div>
              <div class="calendar__date calendar__date--selected calendar__date--last-date">
                <span>10</span>
              </div>
              <div class="calendar__date calendar__date--selected calendar__date--first-date">
                <span>11</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>12</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>13</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>14</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>15</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>16</span>
              </div>
              <div class="calendar__date calendar__date--selected calendar__date--last-date">
                <span>17</span>
              </div>
              <div class="calendar__date calendar__date--selected calendar__date--first-date">
                <span>18</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>19</span>
              </div>
              <div class="calendar__date calendar__date--selected">
                <span>20</span>
              </div>
              <Link to="/calorieIntakePage/2022.05.21">
                <div class="calendar__date calendar__date--selected calendar__date--last-date calendar__date--range-end">
                  <span>21</span>
                </div>
              </Link>
              <div class="calendar__date">
                <Link to="/calorieIntakePage/2022.05.22">
                  <span>22</span>
                </Link>
              </div>
              <div class="calendar__date">
                <span>23</span>
              </div>
              <div class="calendar__date">
                <span>24</span>
              </div>
              <div class="calendar__date">
                <span>25</span>
              </div>
              <div class="calendar__date">
                <span>26</span>
              </div>
              <div class="calendar__date">
                <span>27</span>
              </div>
              <div class="calendar__date">
                <span>28</span>
              </div>
              <div class="calendar__date">
                <span>29</span>
              </div>
              <div class="calendar__date">
                <span>30</span>
              </div>
              <div class="calendar__date">
                <span>31</span>
              </div>
            </div>
          </div>

          <div class="calendar__buttons">
            <button class="calendar__button calendar__button--grey select__button__style">
              Back
            </button>
            <Link to="/graphViewPage">
              <button class="calendar__button calendar__button--primary select__button__style">
                Graph View
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default CalendarViewPage;
