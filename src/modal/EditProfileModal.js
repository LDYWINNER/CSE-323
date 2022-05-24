import React, { useState, useEffect } from "react";
import "./EditProfileModal.css";
import { BsArrowLeft, BsSearch } from "react-icons/bs";
import { Link } from "react-router-dom";
// RegisterModal
const EditProfileModal = ({ data, setData }) => {
  const [userName, setUserName] = useState();
  const [isavailable, setAvailable] = useState(false);
  const [valueSearch, setSearch] = useState("");
  const [list, setList] = useState({});

  return (
    <>
      {data.editProfileModal && (
        <div className="register">
          <div className="register__header">
            <BsArrowLeft
              className="register__back"
              onClick={() =>
                setData({
                  ...data,
                  editProfileModal: !data.editProfileModal,
                })
              }
            ></BsArrowLeft>
            <div
              className="register__home"
              onClick={() =>
                setData({
                  ...data,
                  editProfileModal: !data.editProfileModal,
                })
              }
            >
              DAA
            </div>
          </div>

          <div className="register__main">
            <div className="register__title">Edit your profile</div>

            <form className="register__main-content">
              <br></br>
              <div className="register_subtitle">Change your user name</div>
              <input className="register__name" placeholder="username"></input>
              <div className="register__name-warning">
                {isavailable ? "available username" : "unavailable username"}
              </div>
              <br></br>
              <div className="register_subtitle">
                {" "}
                choose the tags you are interested{" "}
              </div>

              <div className="registertag__main-content">
                <div className="registertag__main-search">
                  <BsSearch className="registertag__main-search-icon" />
                  <input
                    className="registertag__main-search-input"
                    placeholder="search for more tags"
                  ></input>
                </div>

                <div></div>
              </div>

              {isavailable ? (
                <div className="register__register" onClick={() => {}}>
                  {" "}
                  Edit profile
                </div>
              ) : (
                <div className="register__register_unavailable">
                  {" "}
                  Edit profile
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default EditProfileModal;
