import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from './components/Signup';
import Login from './components/Login';
import Createaccount from './components/Createaccount';
import Forgot from './components/forgot';
import Verifycode from './components/verify';
import SetPassword from './components/Setpassword';


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
           <Route path="/" element={<Signup />} />
           <Route path="/login" element={<Login />} />
           <Route path="/Create" element={<Createaccount />} />
           <Route path="/forgot" element={<Forgot />} />
           <Route path="/verify" element={<Verifycode />} />
           <Route path="/setpassword" element={<SetPassword />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
