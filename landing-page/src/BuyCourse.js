import React from "react";

const BuyCourse = () => {

  const getUserId = () => {
    return sessionStorage.getItem("userId");
  };

  const handlePurchase = () => {

    fetch("http://localhost:8080/producer/event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        eventType: "COURSE_PURCHASED",
        userId: getUserId(),
        courseId: "spring-boot",
        timestamp: Date.now()
      })
    });

  };

  return (
    <div>
      <h2>Buy Course</h2>
      <button onClick={handlePurchase}>
        Buy Course
      </button>
    </div>
  );
};

export default BuyCourse;