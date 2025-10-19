import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFetch,fetchFromServer } from "../hooks/useFetch.js";
import { Link } from "react-router-dom";
import { validateUser } from "../../../server/tools/validations.js";

export default function RegisterForm() {
  const { fetchData, setFetchData } = useFetch('');
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState([]);

  const nameRef = useRef();
  const emailRef = useRef();
  const phoneRef = useRef();
  const cityRef = useRef();
  const passwordRef = useRef();
  const verifyPasswordRef = useRef();

  useEffect(() => {localStorage.clear(), []; window.history.pushState(null, "", window.location.href);});

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg([]);
    const formData = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      phone: phoneRef.current.value,
      city: cityRef.current.value,
      password: passwordRef.current.value,
      verifypassword: verifyPasswordRef.current.value,
    };
    const errors = validateUser(formData);

    if (formData.password !== formData.verifypassword) {
      errors.push({ field: "verifypassword", message: "Passwords do not match" });
    }

    if (errors.length !== 0) {
      setErrorMsg(errors);
      return;
    }
    try {
      delete formData.verifypassword;
      const data = await fetchFromServer(`users/register`,'POST', formData)
      if (!data || data.length === 0) {
        setErrorMsg([{ message: "User not found, please sign in" }]);
      } else {
        localStorage.setItem("token", data.token);
        navigate(`/home`);
      }
    } catch (error) {
      if(error.status===400)
        
      alert(error.message);
    }
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Register</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        {errorMsg.length > 0 && (
          <ul style={{ color: "red" }}>
            {errorMsg.map((err, idx) => (
              <li key={idx}>{err.message || Object.values(err).join(", ")}</li>
            ))}
          </ul>
        )}

        <div style={styles.field}>
          <label htmlFor="name" style={styles.label}>Name</label>
          <input id="name" name="name" type="text" ref={nameRef} style={styles.input} required />
        </div>

        <div style={styles.field}>
          <label htmlFor="email" style={styles.label}>Email</label>
          <input id="email" name="email" type="email" ref={emailRef} style={styles.input} required />
        </div>

        <div style={styles.field}>
          <label htmlFor="phone" style={styles.label}>Phone</label>
          <input id="phone" name="phone" type="tel" ref={phoneRef} style={styles.input} />
        </div>

        <div style={styles.field}>
          <label htmlFor="city" style={styles.label}>City</label>
          <input id="city" name="city" type="text" ref={cityRef} style={styles.input} />
        </div>

        <div style={styles.field}>
          <label htmlFor="password" style={styles.label}>Password</label>
          <input
            id="password"
            name="password"
            type="password"
            ref={passwordRef}
            style={styles.input}
            required
            minLength={6}
            maxLength={10}
          />
        </div>

        <div style={styles.field}>
          <label htmlFor="verifypassword" style={styles.label}>Verify Password</label>
          <input
            id="verifypassword"
            name="verifypassword"
            type="password"
            ref={verifyPasswordRef}
            style={styles.input}
            required
            minLength={6}
            maxLength={10}
          />
        </div>

        <button type="submit" style={styles.button}>Register</button>

          <p style={styles.registerLink}>
          Don't have an account? <Link to="/login" style={styles.link}>Login here</Link>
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
    transition: "border-color 0.3s",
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
};