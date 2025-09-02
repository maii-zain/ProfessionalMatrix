// src/App.js
import ProtectedRoute from "./components/ProtectedRoute";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import SignUp from "./components/SignUp";
import AnalyzePage from "./components/AnalyzePage";
import Login from "./components/Login";

// Projects
// import ProjectDetails from "./components/ProjectDetails";
import Project1 from "./components/ProjectDetails";
import Project2 from "./pages/projects/project2";
import Project3 from "./pages/projects/Project3";

// Dashboards & admin
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
import NotFound from "./components/NotFound";
import ManageUsers from "./components/ManageUsers";

// Auth helpers
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

// Payments
import CheckoutPage from "./components/CheckoutPage";        // ✅ تأكدي أن الملف موجود بهذا المسار
import PaymentSuccess from "./components/PaymentSuccess";    // ✅ تأكدي أن الملف موجود بهذا المسار
import PaymentCancelled from "./components/PaymentCancelled";// ✅ تأكدي أن الملف موجود بهذا المسار
import PredictionPage from "./components/PredictionPage";


export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // وقت الحركة
      once: false,    // false = يكرر الترانزيشن مع كل Scroll
    });
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/analyze" element={<AnalyzePage />} />

        {/* <Route path="/project/smart-borders" element={<ProjectDetails />} /> */}
        <Route path="/projects/project1" element={<Project1 />} />
        <Route path="/projects/project2" element={<Project2 />} />
        <Route path="/projects/project3" element={<Project3 />} />

        {/* <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/user-dashboard" element={<UserDashboard />} /> */}
        <Route path="/admin/users" element={<ManageUsers />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Payments */}
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-cancelled" element={<PaymentCancelled />} />

       <Route path="/prediction" element={<PredictionPage />} />
       <Route path="*" element={<NotFound />} />
       <Route
  path="/user-dashboard"
  element={
    <ProtectedRoute>
      <UserDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin-dashboard"
  element={
    <ProtectedRoute>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
      </Routes>
    </Router>
  );
}
