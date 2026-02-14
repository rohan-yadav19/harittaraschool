"use client";

import { useEffect, useState } from "react";

type Props = { token: string; onLogout: () => void };

type StatusData = {
  name: string;
  email: string;
  phone: string | null;
  grade: string | null;
  message: string | null;
  status: string;
  createdAt: string;
};

export default function AdmissionStatus({ token, onLogout }: Props) {
  const [data, setData] = useState<StatusData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admission/status", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load status");
        return res.json();
      })
      .then(setData)
      .catch(() => setError("Could not load your application status."))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) return <p className="mt-6 text-slate-600">Loading…</p>;
  if (error) return <p className="mt-6 text-red-600">{error}</p>;
  if (!data) return null;

  return (
    <div className="mt-6 space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">Application Status</h2>
        <p className="mt-2">
          <span className="font-medium text-slate-700">Status:</span>{" "}
          <span className="rounded bg-amber-100 px-2 py-0.5 text-amber-800">
            {data.status}
          </span>
        </p>
        <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
          <p><span className="font-medium text-slate-700">Name:</span> {data.name}</p>
          <p><span className="font-medium text-slate-700">Email:</span> {data.email}</p>
          {data.phone && <p><span className="font-medium text-slate-700">Phone:</span> {data.phone}</p>}
          {data.grade && <p><span className="font-medium text-slate-700">Grade:</span> {data.grade}</p>}
          {data.message && <p className="sm:col-span-2"><span className="font-medium text-slate-700">Message:</span> {data.message}</p>}
          <p className="sm:col-span-2"><span className="font-medium text-slate-700">Submitted:</span> {new Date(data.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onLogout}
        className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50"
      >
        Logout
      </button>
    </div>
  );
}
