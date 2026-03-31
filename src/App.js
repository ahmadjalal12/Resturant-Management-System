import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from './components/Signup';
import Login from './components/Login';
import Createaccount from './components/Createaccount';
import Forgot from './components/forgot';
import Verifycode from './components/verify';
import SetPassword from './components/Setpassword';
import Dashboard from './components/Dashboard';
// import BURGER from './components/FOOD';
// import Food from './components/FOOD';
import CreateOrder from './components/CreateOrder';
import Kitchen from './components/KitchenDisplay';
import StationDashboard from './components/StationDashboard';
import POSDashboard from './components/AdminOverview';
import OrderHistory from './components/OrderHistory';
import NotificationCenter from './notificationCenter';
import Setting from './notification';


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
           <Route path="/dash" element={<Dashboard />} />
           <Route path="/order" element={<CreateOrder />} />
           <Route path="/kitchen" element={<Kitchen />} />
           <Route path="/station" element={<StationDashboard />} />
           <Route path="/pos" element={<POSDashboard />} />
           <Route path="/history" element={<OrderHistory />} />
           <Route path="/notification" element={<NotificationCenter />} />
           <Route path="/setting" element={<Setting />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
