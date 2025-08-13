import React from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "@/pages/Home";
import Learn, { Quiz } from "@/pages/Learn";
import Tutor from "@/pages/Tutor";
import AuthPage from "@/pages/Auth";
import Challenges from "@/pages/Challenges";
import Gallery from "@/pages/Gallery";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

function TopBar() {
  const { user, logout } = useAuth();
  return (
    <div className="border-b bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-teal-600" />
          <span className="font-semibold">Studio Kreatif SMP</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link to="/learn" className="text-gray-700 hover:text-teal-700">Belajar</Link>
          <Link to="/challenges" className="text-gray-700 hover:text-teal-700">Tantangan</Link>
          <Link to="/gallery" className="text-gray-700 hover:text-teal-700">Galeri</Link>
          <Link to="/tutor" className="text-gray-700 hover:text-teal-700">AI Tutor</Link>
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-gray-700">Halo, {user.name || user.email}</span>
              <Button size="sm" variant="outline" onClick={logout}>Keluar</Button>
            </div>
          ) : (
            <Link to="/auth" className="text-gray-700 hover:text-teal-700">Masuk</Link>
          )}
        </nav>
      </div>
    </div>
  );
}

function Shell({ children }) {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <TopBar />
      {children}
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Shell>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/:moduleId" element={<Learn />} />
            <Route path="/learn/:moduleId/quiz" element={<Quiz />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/tutor" element={<Tutor />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Shell>
      </BrowserRouter>
    </AuthProvider>
  );
}