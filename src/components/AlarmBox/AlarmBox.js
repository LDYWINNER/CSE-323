import { Link } from "react-router-dom";
function AlarmBox({ id, count, hour, minute, ampm, title, days }) {
  function handleOnOff() {
    let curr = document.getElementById("on-off").innerText;
    if (curr === "ON") {
      document.getElementById("on-off").innerText = "OFF";
      document.getElementById("on-off").style.backgroundColor =
        "rgb(216, 223, 212)";
    } else {
      document.getElementById("on-off").innerText = "ON";
      document.getElementById("on-off").style.backgroundColor =
        "rgba(144, 238, 144, 1)";
    }
  }

  return (
    <div className="alarm-box" id="alarm-box1">
      <div className="list-left">
        <div className="time">
          <div>{hour ? hour : " "}</div>
          <div>:</div>
          <div>{minute ? minute : " "}</div>
          <div>{ampm ? ampm : " "}</div>
        </div>
        <div className="btn-on-off">
          <button
            id="on-off"
            // FIXME turns only the one on the top
            onClick={handleOnOff}
          >
            ON
          </button>
        </div>
      </div>
      <div className="list-middle">
        <div className="title">
          <div>{title ? title : " "}</div>
        </div>
        <div className="date">
          <div>{days ? days : " "}</div>
        </div>
      </div>
      <div className="list-right">
        <Link
          to={"/alarmSettingPage/" + id}
          state={{ count: count, isSetting: true }}
        >
          <button className="btn-setting">
            <span className="material-symbols-rounded">settings</span>
          </button>
        </Link>
        <button
          className="btn-delete"
          // FIXME delted only the one on the top
          onClick={() => document.getElementById("alarm-box1").remove()}
        >
          <span className="material-symbols-rounded">delete</span>
        </button>
      </div>
    </div>
  );
}

export default AlarmBox;
