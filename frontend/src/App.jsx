// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// UI Components
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { Toast, ToastTitle, ToastDescription, ToastClose, ToastViewport } from "@/components/ui/toast";

// Pages & Layout
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Landing from "./pages/Landing";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import ResourceList from "./pages/ResourceList";
import ResourceUpload from "./pages/ResourceUpload";
import Resources from "./components/Resources";


const App = () => {
  const [showToast, setShowToast] = useState(false);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/resources" element={<ResourceList />} />
            <Route path="/upload" element={<ResourceUpload />} />
            <Route path="*" element={<Navigate to="/" />} />
            
<Route path="/resources" element={<Resources />} />
          </Routes>

          {/* Example button to trigger toast */}
          <div className="my-6 flex flex-col items-center">
            <Button onClick={() => setShowToast(true)} className="mb-4">
              Show Toast
            </Button>
            <Textarea placeholder="Try typing something..." />
          </div>

          {/* Toast Component */}
          {showToast && (
            <Toast
              className="bg-white border p-4 shadow-md"
              onOpenChange={setShowToast} // closes toast when dismissed
            >
              <ToastTitle>Action Successful!</ToastTitle>
              <ToastDescription>Your request has been completed successfully.</ToastDescription>
              <ToastClose />
            </Toast>
          )}

          {/* Toast Viewport - required for all Shadcn toasts */}
          <ToastViewport />
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
