import React, { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);

    console.log("Complete Username:", value);

    console.log("Username Character by Character:");
    value.split("").forEach((char) => {
      console.log(char);
    });
  };

  return (
    <div>
      <h1>Course Enrollment Portal</h1>

      <input
        type="text"
        placeholder="Enter Username"
        value={username}
        onChange={handleUsernameChange}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
    </div>
  );
}

export default Login;