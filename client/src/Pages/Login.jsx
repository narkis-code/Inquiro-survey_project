import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFetch, fetchFromServer } from "../hooks/useFetch.js";

export default function Login() {
  const [loginParameters, setLoginParameters] = useState({ email: "", password: "" });
  const [emailMsg, setEmailMsg] = useState("");
  const [pswMsg, setPswMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();
  const { fetchData } = useFetch();

  useEffect(() => { localStorage.clear(), []; window.history.pushState(null, "", window.location.href); });

  function validationChecking() {
    let isValid = true;
    if (loginParameters.email === "") {
      setEmailMsg("Required field");
      isValid = false;
    } else setEmailMsg("");

    if (loginParameters.password.length < 5) {
      setPswMsg("Password must be at least 5 characters");
      isValid = false;
    } else setPswMsg("");

    return isValid;
  }

  async function handleLogin(e) {
    e.preventDefault();
    if (!validationChecking()) return;

    try {
      debugger
      const data = await fetchFromServer("users/login", "POST", loginParameters);
      if (!data || data.length === 0) {
        setErrorMsg("User not found, please register");
      } else {
        console.log("DATA FROM SERVER:", data);
        localStorage.setItem("token", data.token);
        delete data.user.token;
        navigate(`/home`);
      }
    } catch (error) {
      if (error.status === 400)
        alert("שם משתמש או הסיסמא שגויים");
      else
        alert("קרתה שגיאה בהתחברות אנא נסה שנית")
    }
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Login</h2>
      <form onSubmit={handleLogin} style={styles.form}>
        {errorMsg && <p style={styles.error}>{errorMsg}</p>}

        <div style={styles.field}>
          <label htmlFor="emailLogin" style={styles.label}>Email</label>
          <input
            type="text"
            id="emailLogin"
            onChange={(e) => setLoginParameters({ ...loginParameters, email: e.target.value })}
            value={loginParameters.email}
            style={styles.input}
          />
          {emailMsg && <p style={styles.error}>{emailMsg}</p>}
        </div>

        <div style={styles.field}>
          <label htmlFor="passwordLogin" style={styles.label}>Password</label>
          <input
            type="password"
            id="passwordLogin"
            onChange={(e) => setLoginParameters({ ...loginParameters, password: e.target.value })}
            value={loginParameters.password}
            style={styles.input}
          />
          {pswMsg && <p style={styles.error}>{pswMsg}</p>}
        </div>

        <button type="submit" style={styles.button}>Login</button>

        <p style={styles.registerLink}>
          Don't have an account? <Link to="/register" style={styles.link}>Register here</Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "6px",
    fontWeight: "600",
    color: "#555",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "16px",
    outlineColor: "#007BFF",
  },
  error: {
    color: "red",
    fontSize: "14px",
    marginTop: "5px",
  },
  button: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#007BFF",
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer",
    fontWeight: "700",
  },
  registerLink: {
    textAlign: "center",
    marginTop: "10px",
  },
  link: {
    color: "#007BFF",
    textDecoration: "none",
    fontWeight: "600",
  },
};