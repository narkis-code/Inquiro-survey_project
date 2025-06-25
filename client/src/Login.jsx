import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// import { Navigate, useNavigate } from "react-router-dom";
import { useFetch } from "./hooks/useFetch.js";

function Login() {
  const [loginParameters, setLoginParameters] = useState({ userId: "", password: "" });
  const [userIdMsg, setuserIdMsg] = useState("");
  const [pswMsg, setPswMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  // const navigate = useNavigate();
  const { fetchData } = useFetch();

  useEffect(() => localStorage.clear(), []);

  function validationChecking() {
    let isValid = true;
    // if (loginParameters.userId === "") {
    //   setuserIdMsg("required field");
    //   isValid = false;
    // } else setuserIdMsg("");

    // if (loginParameters.password.length < 5) {
    //   setPswMsg("password must contain at least 5 digits");
    //   isValid = false;
    // } else setPswMsg("");

    return isValid;
  }

  async function handleLogin(e) {
    e.preventDefault();
    if (!validationChecking()) return;

    try {
      const data = await fetchData("users/login", "POST", {
        userId: loginParameters.userId,
        password: loginParameters.password,
      });
      if (data.length === 0) {
        setErrorMsg("user not found, please sign in");
      } else {
      localStorage.setItem("token", result.user.token);
        navigate(`/users/${data[0].id}`);
      }
    } catch (error) {
      setErrorMsg("Failed to login. Please try again.");
    }
  }


   async function handleLogin(e) {
    e.preventDefault();

    try {
 
 
      localStorage.setItem("token", result.user.token);
      if (onLoginSuccess) onLoginSuccess(); // קפיצה לדף אחר אם צריך

    } catch (err) {
      setMessage("Login failed: " + err.message);
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <p>{errorMsg}</p>
      <label htmlFor="userIdLogin">userId:</label>
      <input
        type="text"
        id="userIdLogin"
        onChange={(e) => setLoginParameters({ ...loginParameters, userId: e.target.value })}
        value={loginParameters.userId}
      />
      <p>{userIdMsg}</p>
      <label htmlFor="passwordLogin">password</label>
      <input
        type="password"
        id="passwordLogin"
        onChange={(e) => setLoginParameters({ ...loginParameters, password: e.target.value })}
        value={loginParameters.password}
      />
      <p>{pswMsg}</p>
      <button type="submit">send</button>
      <Link to={"/register"}>doesn't have an account? please sign in</Link>
    </form>
  );
}


export default Login;