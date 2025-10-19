import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const BASE_URL = "http://localhost:3000/";

export const useFetch = (url) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetch() {
      try {
        const dataFromServer = await fetchFromServer(url);
        console.log(dataFromServer);
        setData(dataFromServer || []);
        console.log(dataFromServer, "in use fetch");
      } catch (error) {
        
     
        console.error("Failed to fetch todos:", error);
      }
    }

    if (url) {
      fetch();
    }
  }, [url]);

  return [data, setData];
};

export async function fetchFromServer(url, method = "GET", body = null) {
 
  try {
    // const token = localStorage.getItem('token');
    const shouldAddToken = !url.includes("register") && !url.includes("login");
    const token = shouldAddToken ? localStorage.getItem('token') : null;
    const options = {
      method: method,
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(body && { "Content-Type": "application/json" })
      },
    };
    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(BASE_URL + url, options);

    if (!response.ok) {
       debugger
        if (response.status === 403) {
          // הטוקן לא תקף או שפג תוקפו
          if(localStorage.getItem('token')){
          localStorage.removeItem('token');

          }
          alert('החיבור שלך פג תוקף, אנא התחבר/י מחדש.');
          window.location.href = '/login';
       
         
        }

      // ננסה לקרוא את תוכן השגיאה מהשרת (בהנחה שהיא מחזירה JSON)
      let errorMsg = `Error ${response.status}: ${response.statusText}`;
      try {
        const errorData = await response.json();
        if (errorData.error) {
          errorMsg = errorData.error;  // הודעת שגיאה מהשרת
        }
      } catch (err) {
        // אם לא JSON, נשאיר את ההודעה הגנרית
        handleError(err)
      }
      const friendlyMessage = handleError(new Error(errorMsg));
      throw new Error(friendlyMessage);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}

function handleError(error) {
 
  const msg = error.message || "";

  // בדיקה של חלקים שונים בהודעת השגיאה ושינוי להודעה ידידותית
  // if (msg.includes("Duplicate entry") || msg.includes("users.email")) {
  //   return "האימייל כבר קיים במערכת. אנא השתמש באימייל אחר.";
  // }

  if (msg.includes("Validation failed")) {
    return msg.replace("Validation failed: ", "שגיאת אימות: ");
  }

  if (msg.includes("401")) {
    return "אינך מורשה לבצע פעולה זו. אנא התחבר/התחברי.";
  }

  if (msg.includes("500")) {
    return "שגיאת שרת פנימית. אנא נסה שוב מאוחר יותר.";
  }

  // ברירת מחדל - מחזיר את ההודעה המקורית
  return msg || "אירעה שגיאה לא צפויה. אנא נסה שוב.";
}

