import React, { useState } from "react";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "1234") {
        alert("Login Successful");
    } else {
        alert("Invalid Username or Password");
    }
};

    return (
    <div style={styles.container}>
        <form style={styles.form} onSubmit={handleLogin}>
        <h2>User Login</h2>

        <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
            required
        />

        <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
        />

        <button type="submit" style={styles.button}>
            Login
        </button>
        </form>
    </div>
);
}

const styles = {
    container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f4f4",
},
    form: {
    width: "300px",
    padding: "25px",
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px gray",
    textAlign: "center",
},
    input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
},
    button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "blue",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
},
};

export default Login;