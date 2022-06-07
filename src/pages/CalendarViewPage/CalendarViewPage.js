import React from "react";
import { Link } from "react-router-dom";
import "./CalendarViewPage.css";

const CalendarViewPage = () => {
  return (
    <>
      <div>
        {" "}
        <h2>Kuhn's Diet Manage Process</h2>
        <div className="calendar">
          <div className="calendar__opts">
            <select
              className="calendar__month select__button__style select__style"
              id="calendar__month"
              defaultValue="May"
            >
              <option>Jan</option>
              <option>Feb</option>
              <option>Mar</option>
              <option>Apr</option>
              <option>May</option>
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
              defaultValue="2022"
            >
              <option>2019</option>
              <option>2020</option>
              <option>2021</option>
              <option>2022</option>
            </select>
          </div>

          <div className="calendar__body">
            <div className="calendar__days">
              <div>M</div>
              <div>T</div>
              <div>W</div>
              <div>T</div>
              <div>F</div>
              <div>S</div>
              <div>S</div>
            </div>

            <div className="calendar__dates">
              <div className="calendar__date calendar__date--grey">
                <span>27</span>
              </div>
              <div className="calendar__date calendar__date--grey">
                <span>28</span>
              </div>
              <div className="calendar__date calendar__date--grey">
                <span>29</span>
              </div>
              <div className="calendar__date calendar__date--grey">
                <span>30</span>
              </div>
              <Link
                to="/calorieIntakePage/2022.05.01"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected calendar__date--first-date calendar__date--range-start">
                  <span>1</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.02"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>2</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.03"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected calendar__date--last-date">
                  <span>3</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.04"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected calendar__date--first-date">
                  <span>4</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.05"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>5</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.06"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>6</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.07"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>7</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.08"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>8</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.09"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>9</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.10"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected calendar__date--last-date">
                  <span>10</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.11"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected calendar__date--first-date">
                  <span>11</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.12"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>12</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.13"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>13</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.14"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>19</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.15"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>15</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.16"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>16</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.17"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected calendar__date--last-date">
                  <span>17</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.18"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected calendar__date--first-date">
                  <span>18</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.19"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>19</span>
                </div>
              </Link>

              <Link
                to="/calorieIntakePage/2022.05.20"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected">
                  <span>20</span>
                </div>
              </Link>
              <Link
                to="/calorieIntakePage/2022.05.21"
                style={{ textDecoration: "none" }}
              >
                <div className="calendar__date calendar__date--selected calendar__date--last-date calendar__date--range-end">
                  <span>21</span>
                </div>
              </Link>
              <div className="calendar__date">
                <Link
                  to="/calorieIntakePage/2022.05.22"
                  className="calendar__font"
                >
                  <span>22</span>
                </Link>
              </div>
              <div className="calendar__date">
                <Link
                  to="/calorieIntakePage/2022.05.23"
                  className="calendar__font"
                >
                  <span>23</span>
                </Link>
              </div>
              <div className="calendar__date">
                <Link
                  to="/calorieIntakePage/2022.05.24"
                  className="calendar__font"
                >
                  <span>24</span>
                </Link>
              </div>
              <div className="calendar__date">
                <Link
                  to="/calorieIntakePage/2022.05.25"
                  className="calendar__font"
                >
                  <span>25</span>
                </Link>
              </div>
              <div className="calendar__date">
                <Link
                  to="/calorieIntakePage/2022.05.26"
                  className="calendar__font"
                >
                  <span>26</span>
                </Link>
              </div>
              <div className="calendar__date">
                <Link
                  to="/calorieIntakePage/2022.05.27"
                  className="calendar__font"
                >
                  <span>27</span>
                </Link>
              </div>
              <div className="calendar__date">
                <Link
                  to="/calorieIntakePage/2022.05.28"
                  className="calendar__font"
                >
                  <span>28</span>
                </Link>
              </div>
              <div className="calendar__date">
                <Link
                  to="/calorieIntakePage/2022.05.29"
                  className="calendar__font"
                >
                  <span>29</span>
                </Link>
              </div>
              <div className="calendar__date">
                <Link
                  to="/calorieIntakePage/2022.05.30"
                  className="calendar__font"
                >
                  <span>30</span>
                </Link>
              </div>
              <div className="calendar__date">
                <Link
                  to="/calorieIntakePage/2022.05.31"
                  className="calendar__font"
                >
                  <span>31</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="calendar__buttons">
            <Link to="/graphViewPage" style={{ textDecoration: "none" }}>
              <button className="calendar__button calendar__button--primary select__button__style">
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
