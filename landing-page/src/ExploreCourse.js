import React, { useEffect } from "react";

const ExploreCourse = () => {

  const getUserId = () => {
    let userId = sessionStorage.getItem("userId");

    if (!userId) {
      userId = "user-" + crypto.randomUUID();
      sessionStorage.setItem("userId", userId);
    }

    return userId;
  };

  useEffect(() => {

    fetch("http://localhost:8080/producer/event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        eventType: "COURSE_VIEWED",
        userId: getUserId(),
        courseId: "spring-boot",
        timestamp: Date.now()
      })
    });

  }, []);

  return (
    <div>
      <h2>Explore Spring Boot Course</h2>
      <p>Learn Spring Boot from scratch with real-world projects.</p>
    </div>
  );
};

export default ExploreCourse;