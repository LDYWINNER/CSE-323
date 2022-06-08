import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AlarmBox from "../../components/AlarmBox/AlarmBox";
import "./AlarmListPage.css";

function AlarmListPage({ alarmSettings, setAlarmSettings }) {
  console.log("🚀 ~ file: AlarmListPage.js ~ line 7 ~ AlarmListPage ~ alarmSettings", alarmSettings)
  var count = 0;
  let location = useLocation();
  let stateFromSettingPage = location.state;
  // REVIEW below is logged twice in the consol and I don't know why???
  // console.log('stateFromSettingPage: ', stateFromSettingPage);

  if (stateFromSettingPage) {
    count = stateFromSettingPage.count;
  } else {
    count = 0;
  }

  return (
    <div className="alarm-list-page-wrapper">
      <div className="page-header">
        <h1 className="page-title">Alarm List</h1>
        <div id="btn-add-alarm-wrapper">
          <Link to="/alarmSettingPage/-1" state={{ count: count }}>
            <button className="btn-add-alarm">
              <span className="material-symbols-rounded">alarm_add</span>
            </button>
          </Link>
        </div>
      </div>

      <div className="alarm-list" id="alarm-list">
        <p className="empty-list">Click the Add Alarm icon to add the alarm</p>
        {alarmSettings.map((setting, i) => {
          console.log("dddd", i);
          return (
            <AlarmBox
              id={i}
              count={count}
              hour={setting.hour}
              minute={setting.minute}
              ampm={setting.ampm}
              title={setting.title}
              days={setting.days}
            />
          );
        })}
      </div>
    </div>
  );
}

export default AlarmListPage;
