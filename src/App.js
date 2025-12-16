import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthPage from "./AuthPage";
import BarberOnboarding from "./BarberOnboarding";
// function App() {
//   return <AuthPage />;
// }
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/onboarding" element={<BarberOnboarding />} />
      </Routes>
    </Router>
  );
}
// export default App;
