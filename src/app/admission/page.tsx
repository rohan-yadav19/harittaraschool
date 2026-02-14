"use client";

import { useState, useEffect } from "react";
import AdmissionForm from "./AdmissionForm";
import AdmissionLogin from "./AdmissionLogin";
import AdmissionStatus from "./AdmissionStatus";

type View = "form" | "login" | "status";

export default function AdmissionPage() {
  const [view, setView] = useState<View>("form");
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("admission_token");
    if (stored) {
      setToken(stored);
      setView("status");
    }
  }, []);

  const handleEnquirySuccess = () => {
    setView("login");
  };

  const handleLoginSuccess = (t: string) => {
    if (typeof window !== "undefined") localStorage.setItem("admission_token", t);
    setToken(t);
    setView("status");
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") localStorage.removeItem("admission_token");
    setToken(null);
    setView("form");
  };

  if (token && view === "status") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-800">Admission Enquiry</h1>
        <AdmissionStatus token={token} onLogout={handleLogout} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-800">Admission Enquiry</h1>
      <p className="mt-2 text-slate-600">
        Submit an enquiry or log in to check your application status.
      </p>

      <div className="mt-6 flex gap-4 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setView("form")}
          className={`border-b-2 px-2 py-2 font-medium ${
            view === "form"
              ? "border-sky-600 text-sky-600"
              : "border-transparent text-slate-600 hover:text-slate-800"
          }`}
        >
          New Enquiry
        </button>
        <button
          type="button"
          onClick={() => setView("login")}
          className={`border-b-2 px-2 py-2 font-medium ${
            view === "login"
              ? "border-sky-600 text-sky-600"
              : "border-transparent text-slate-600 hover:text-slate-800"
          }`}
        >
          Login
        </button>
      </div>

      {view === "form" && <AdmissionForm onSuccess={handleEnquirySuccess} />}
      {view === "login" && <AdmissionLogin onSuccess={handleLoginSuccess} />}
    </div>
  );
}
