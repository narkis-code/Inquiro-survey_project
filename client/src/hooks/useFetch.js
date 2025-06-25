import { useState, useEffect } from "react";

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const BASE_URL = "http://localhost:3000/";

  useEffect(() => {
    async function fetchTodos() {
      try {
        const dataFromServer = await fetchFromServer(BASE_URL + url);
        console.log(dataFromServer);
        setData(dataFromServer || []);
        console.log(dataFromServer, "in use fetch");
      } catch (error) {
        console.error("Failed to fetch todos:", error);
      }
    }

    if (url) {
      fetchTodos(); // קרא לפונקציה
    }
  }, [url]);

  return [data, setData];
};

async function fetchFromServer(url, method = "GET", body = null) {
  try {
    const options = {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}
