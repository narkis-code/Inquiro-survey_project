import { useState, createContext } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardPage from "./Pages/DashboardPage";
import Login from "./Login.jsx";
import { LogIn } from 'lucide-react';

export const AuthContext = createContext(null);
function App() {
  const [token, setToken] = useState(JSON.parse(localStorage.getItem('token')));
  const changeToken = (updateToken) => { setToken(updateToken) }
  return (
    <>
      <AuthContext.Provider value={{ token, changeToken }}>
        
        <BrowserRouter>

          <Routes>
            <Route index element={<DashboardPage />} />
            <Route path='login' element={<Login />} />
            <Route element={<DashboardPage />}>
              {/* <Route path='home' element={<ProtectedRoute><Home /></ProtectedRoute>} />
              <Route path='info' element={<ProtectedRoute><Info /></ProtectedRoute>} />
              <Route path='posts' element={<ProtectedRoute><Posts /></ProtectedRoute>} />
              <Route path='todos' element={<ProtectedRoute><Todos /></ProtectedRoute>} /> */}
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthContext.Provider>
    </>
  )
}

export default App