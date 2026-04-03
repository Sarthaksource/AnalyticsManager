import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AuthPage() {

  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const loginUser = () => {

    if (!username) {
      alert("Enter a username");
      return;
    }

    const userId = "user_" + Math.floor(Math.random() * 100000);

    sessionStorage.setItem("userId", userId);
    sessionStorage.setItem("username", username);

    navigate("/explore");
  };

  return (
    <div style={{textAlign:"center", marginTop:"100px"}}>

      <h2>Login / Signup</h2>

      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br/><br/>

      <button onClick={loginUser}>
        Start Session
      </button>

    </div>
  );
}

export default AuthPage;