"use client";

import Link from "next/link";
import { useState } from "react";

const initialWaitlist = [
  { id: 1, name: "Sandra Kim", condition: "Blood Pressure Check", waitDays: 12, phone: "(503) 555-0142", email: "sandra.kim@email.com", noShowScore: 3, preferredTime: "Morning", aiScore: 98, status: "waiting" },
  { id: 2, name: "Robert Torres", condition: "Diabetes Follow-up", waitDays: 8, phone: "(503) 555-0189", email: "rtorres@email.com", noShowScore: 1, preferredTime: "Any", aiScore: 91, status: "waiting" },
  { id: 3, name: "Anne Fischer", condition: "Annual Physical", waitDays: 5, phone: "(503) 555-0231", email: "anne.f@email.com", noShowScore: 5, preferredTime: "Afternoon", aiScore: 87, status: "waiting" },
  { id: 4, name: "David Park", condition: "Skin Concern", waitDays: 3, phone: "(503) 555-0167", email: "dpark@email.com", noShowScore: 2, preferredTime: "Morning", aiScore: 74, status: "waiting" },
  { id: 5, name: "Lucy Morgan", condition: "Follow-up Visit", waitDays: 1, phone: "(503) 555-0344", email: "lucy.m@email.com", noShowScore: 7, preferredTime: "Evening", aiScore: 62, status: "waiting" },
];

export default function WaitlistPage() {
  const [patients, setPatients] = useState(initialWaitlist);
  const [notifying, setNotifying] = useState<number | null>(null);

  const notify = (id: number) => {
    setNotifying(id);
    setTimeout(() => {
      setPatients(prev => prev.map(p => p.id === id ? { ...p, status: "notified" } : p));
      setNotifying(null);
    }, 2000);
  };

  const confirm = (id: number) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, status: "confirmed" } : p));
  };

  const remove = (id: number) => {
    setPatients(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">CF</span>
            </div>
            <span className="text-lg font-bold text-slate-900">ClinicFlow</span>
          </Link>
          <span className="text-slate-300">|</span>
          <span className="text-slate-500 text-sm">Waitlist Management</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/demo" className="text-sm text-blue-600 hover:underline">← Dashboard</Link>
          <Link href="/intake" className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            New Patient Intake
          </Link>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: "On Waitlist", value: patients.filter(p => p.status === "waiting").length.toString() },
            { label: "Notified Today", value: patients.filter(p => p.status === "notified").length.toString() },
            { label: "Confirmed", value: patients.filter(p => p.status === "confirmed").length.toString() },
            { label: "Avg Wait Days", value: Math.round(patients.reduce((s, p) => s + p.waitDays, 0) / patients.length).toString() + "d" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-slate-100 p-5">
              <div className="text-sm text-slate-500 mb-1">{s.label}</div>
              <div className="text-2xl font-bold text-slate-900">{s.value}</div>
            </div>
          ))}
        </div>

        {/* AI Banner */}
        <div className="bg-blue-600 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🤖</span>
            <div>
              <div className="text-white font-semibold text-sm">AI Waitlist Intelligence Active</div>
              <div className="text-blue-200 text-xs">Patients ranked by urgency, wait time, no-show history, and appointment fit</div>
            </div>
          </div>
          <button
            onClick={() => patients.filter(p => p.status === "waiting").slice(0, 2).forEach(p => notify(p.id))}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-50 transition-colors shrink-0"
          >
            Auto-Fill Open Slots
          </button>
        </div>

        {/* Waitlist Table */}
        <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-semibold text-slate-900">Waitlist Queue</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {patients.map((p, i) => (
              <div key={p.id} className={`px-6 py-4 flex items-center gap-4 ${
                p.status === "confirmed" ? "bg-emerald-50" :
                p.status === "notified" ? "bg-blue-50" : ""
              }`}>
                {/* Rank */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                  i === 0 ? "bg-amber-400 text-white" :
                  i === 1 ? "bg-slate-300 text-slate-600" :
                  "bg-slate-100 text-slate-400"
                }`}>
                  {i + 1}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-slate-900">{p.name}</span>
                    {p.status === "confirmed" && <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">✓ Confirmed</span>}
                    {p.status === "notified" && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">📲 Notified</span>}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {p.condition} · {p.phone} · {p.preferredTime} preferred · Waiting {p.waitDays}d
                  </div>
                </div>

                {/* Scores */}
                <div className="hidden md:flex items-center gap-4 shrink-0">
                  <div className="text-center">
                    <div className={`text-sm font-bold ${p.aiScore >= 90 ? "text-emerald-600" : p.aiScore >= 75 ? "text-blue-600" : "text-slate-500"}`}>
                      {p.aiScore}
                    </div>
                    <div className="text-xs text-slate-400">AI score</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-sm font-bold ${p.noShowScore >= 6 ? "text-red-500" : p.noShowScore >= 3 ? "text-amber-500" : "text-emerald-600"}`}>
                      {p.noShowScore}/10
                    </div>
                    <div className="text-xs text-slate-400">No-show risk</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  {p.status === "waiting" && (
                    <button
                      onClick={() => notify(p.id)}
                      disabled={notifying === p.id}
                      className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                    >
                      {notifying === p.id ? "Sending..." : "Notify"}
                    </button>
                  )}
                  {p.status === "notified" && (
                    <button
                      onClick={() => confirm(p.id)}
                      className="text-xs bg-emerald-600 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-700 transition-colors"
                    >
                      Mark Confirmed
                    </button>
                  )}
                  <button
                    onClick={() => remove(p.id)}
                    className="text-xs text-slate-400 hover:text-red-500 transition-colors px-2 py-1.5"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          {patients.length === 0 && (
            <div className="px-6 py-12 text-center text-slate-400">
              <div className="text-4xl mb-3">🎉</div>
              <div className="font-medium">Waitlist is empty</div>
              <div className="text-sm mt-1">All patients have been placed or removed</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
