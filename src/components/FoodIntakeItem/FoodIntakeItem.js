import React from "react";
import "./FoodIntakeItem.css";

const FoodIntakeItem = () => {
  return (
    <>
      <div className="review--somm">
        <div className="review__title">
          <div className="review__user">
            <div className="review__user-image">
              <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80" />
            </div>
            {/* <img className = "review__user-image" src = "https://mymodernmet.com/wp/wp-content/uploads/2020/08/sommelier-shutterstock-1.jpg"> </img> */}
            <div className="review__user-info">
              <div className="review__user-name">{dumyReviewdata.name}</div>
              <div className="review__user-date">
                {dumyReviewdata.createdAt}
              </div>
            </div>
            <div className="review__user-icon">
              {" "}
              {userstatus == 1 ? <MdWineBar /> : <div></div>}{" "}
            </div>
          </div>
          <div
            className={
              userstatus == 1 ? "review__user-rate--somm" : "review__user-rate"
            }
          >
            {" "}
            <BsFillStarFill />
            {dumyReviewdata.rating}{" "}
          </div>
        </div>
        <div className="review__tag">{getTags(dumyReviewdata.tags)}</div>
        <div className="review__content"> {dumyReviewdata.content} </div>
      </div>
    </>
  );
};

export default Review;
