// import React,{useState,useContext} from 'react'
// // import { AuthContext } from '../App';
// import { useNavigate,Link } from 'react-router-dom';
// import "../CSS/LoginPage.css"; 
// // import useFetch from '../hooks/useFetch';
// function LogIn() {
//   // // const { token, changeToken } = useContext(AuthContext);
//   // const { token, changeToken } = "useContext(AuthContext)";
//   // const [message, setMessage] = useState('');
//   // const [formData, setFormData] = useState({
//   //   username: "",
//   //   password: ""
//   // });
//   // const navigate = useNavigate();

//   // // const { data, loading, error, fetchAPI } = useFetch();
//   // function handleChange(event) {
//   //   const { name, value } = event.target;
//   //   setFormData(prevFormData => ({
//   //     ...prevFormData,
//   //     [name]: value
//   //   }));
//   //   switch (name) {
//   //     case "password":
//   //       validPassword(value);
//   //       break;
//   //     default:
//   //       break;
//   //   }

//   // }

//   // function validPassword(password) {
//   //   if (password.length < 6) {
//   //     setMessage("הסיסמה חייבת להיות לפחות 6 תוים");
//   //   } else {
//   //     setMessage("");
//   //   }
//   // }

//   // function handleSubmit(event) {
//   //   event.preventDefault();
//   //   if (!message) {
//   //     const userDetails = {
//   //       username: formData.username,
//   //       password: formData.password,
//   //     };

//   //     fetchAPI(`http://localhost:3000/users?username=${userDetails.username}&password=${userDetails.password}`,
//   //      { method: "GET" },
//   //     (data) => {  chekIsExisting(data, userDetails) } )
//   //   } else {
//   //     alert("יש שגיאה בשדות: " + message);
//   //   }
//   // }
//   // function chekIsExisting(newData, userDetails) {
//   //   console.log("in check"+newData[0].name)
//   //   if (newData.length>0 && newData[0].name==userDetails.username) {
//   //     changeToken({...userDetails , email:newData[0].email})
//   //     localStorage.setItem('currentUser', JSON.stringify({...userDetails , email:newData[0].email}));
//   //     navigate('/home');
//   //   }
//   //   else {
//   //     alert("this user does not exsisting, please register")
//   //     navigate('/register');
//   //   }
//   // }

//  return (
//     <form onSubmit={handleSubmit}>
//       <h2>התחברות</h2>
//       <div>
//         <input
//           placeholder="שם משתמש"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />
//       </div>
//       <div>
//         <input
//           type="password"
//           placeholder="סיסמה"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//       </div>
//       <button type="submit">התחבר</button>
//     </form>
//   );
// }

// export default LogIn

import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // כאן בדרך כלל שולחים לשרת
    // לצורך דוגמה - טוקן פיקטיבי:
    const fakeToken = "abc123token";
    localStorage.setItem("token", fakeToken);
    onLogin(fakeToken);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>התחברות</h2>
      <div>
        <input
          placeholder="שם משתמש"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div>
        <input
          type="password"
          placeholder="סיסמה"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button type="submit">התחבר</button>
    </form>
  );
}
