import React from "react";

const EnrollCourse = () => {

  const getUserId = () => {
    return sessionStorage.getItem("userId");
  };

  const handleEnroll = () => {

    fetch("http://localhost:8080/producer/event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        eventType: "ENROLL_CLICKED",
        userId: getUserId(),
        courseId: "spring-boot",
        timestamp: Date.now()
      })
    });

  };

  return (
    <div>
      <h2>Enroll in Course</h2>
      <button onClick={handleEnroll}>
        Enroll Now
      </button>
    </div>
  );
};

export default EnrollCourse;