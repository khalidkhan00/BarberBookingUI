import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthPage from "./AuthPage";
import BarberOnboarding from "./BarberOnboarding";
import CustomerHome from "./CustomerHome"
import SalonAdminDashboard from "./SalonAdminDashboard";
import CustomerProfile from "./CustomerProfile";
// import LoginPage from "./LoginPage";
// function App() {
//   return <AuthPage />;
// }
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/onboarding" element={<BarberOnboarding />} />
        {/* <Route path="/onboardingCusotmer" element={<CustomerHome />} /> */}
        <Route path="/customer-home" element={<CustomerHome />}/>
        <Route path="/admin-dashboard" element={<SalonAdminDashboard />}/>
        <Route path="/profile" element={<CustomerProfile />}/>
      </Routes>
    </Router>
  );
}
// export default App;
