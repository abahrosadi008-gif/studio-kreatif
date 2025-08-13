import React from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "@/pages/Home";
import Learn, { Quiz } from "@/pages/Learn";
import Tutor from "@/pages/Tutor";
import { Toaster } from "@/components/ui/toaster";

function Shell({ children }) {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="border-b bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-teal-600" />
            <span className="font-semibold">Studio Kreatif SMP</span>
          </Link>
          <nav className="flex items-center gap-3 text-sm">
            <Link to="/learn" className="text-gray-700 hover:text-teal-700">Belajar</Link>
            <Link to="/tutor" className="text-gray-700 hover:text-teal-700">AI Tutor</Link>
          </nav>
        </div>
      </div>
      {children}
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/learn/:moduleId" element={<Learn />} />
          <Route path="/learn/:moduleId/quiz" element={<Quiz />} />
          <Route path="/tutor" element={<Tutor />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Shell>
    </BrowserRouter>
  );
}