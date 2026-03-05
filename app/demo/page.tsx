"use client";

import Link from "next/link";
import { useState } from "react";

const appointments = [
  { time: "9:00 AM", patient: "James Harrington", type: "Annual Physical", status: "checked-in" },
  { time: "9:30 AM", patient: "Maria Santos", type: "Follow-up Visit", status: "confirmed" },
  { time: "10:00 AM", patient: "Derek O'Brien", type: "Blood Pressure Check", status: "confirmed" },
  { time: "10:30 AM", patient: "—", type: "OPEN SLOT", status: "open" },
  { time: "11:00 AM", patient: "Lily Zhang", type: "New Patient Intake", status: "confirmed" },
  { time: "11:30 AM", patient: "Tom Briggs", type: "Diabetes Follow-up", status: "no-show-risk" },
  { time: "1:00 PM", patient: "Patricia Ruiz", type: "Skin Examination", status: "confirmed" },
  { time: "1:30 PM", patient: "—", type: "OPEN SLOT", status: "open" },
  { time: "2:00 PM", patient: "Kevin Walsh", type: "Routine Check", status: "confirmed" },
];

const waitlistPatients = [
  { name: "Sandra Kim", condition: "Blood Pressure", waitDays: 12, score: 98, phone: "(503) 555-0142" },
  { name: "Robert Torres", condition: "Diabetes Follow-up", waitDays: 8, score: 91, phone: "(503) 555-0189" },
  { name: "Anne Fischer", condition: "Annual Physical", waitDays: 5, score: 87, phone: "(503) 555-0231" },
  { name: "David Park", condition: "Skin Concern", waitDays: 3, score: 74, phone: "(503) 555-0167" },
];

export default function DemoPage() {
  const [notified, setNotified] = useState<string | null>(null);
  const [slotFilled, setSlotFilled] = useState(false);

  const handleNotify = (name: string) => {
    setNotified(name);
    setTimeout(() => {
      setSlotFilled(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">CF</span>
            </div>
            <span className="text-lg font-bold text-slate-900">ClinicFlow</span>
          </Link>
          <span className="text-slate-300">|</span>
          <span className="text-slate-500 text-sm">Riverside Family Practice — Dr. Sarah Chen</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">● Live Demo</span>
          <Link href="/intake" className="text-sm text-blue-600 hover:underline">Patient Intake →</Link>
          <Link href="/waitlist" className="text-sm text-blue-600 hover:underline">Waitlist →</Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Today's Appointments", value: "9", sub: "2 open slots", color: "blue" },
            { label: "Waitlist Patients", value: "4", sub: "Ready to fill", color: "emerald" },
            { label: "No-Show Risk", value: "1", sub: "High-risk flagged", color: "amber" },
            { label: "Monthly Recovery", value: "$4,200", sub: "This month", color: "purple" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-slate-100 p-5">
              <div className="text-sm text-slate-500 mb-1">{s.label}</div>
              <div className="text-2xl font-bold text-slate-900">{s.value}</div>
              <div className={`text-xs mt-1 ${
                s.color === "emerald" ? "text-emerald-600" :
                s.color === "amber" ? "text-amber-600" :
                s.color === "purple" ? "text-purple-600" : "text-blue-600"
              }`}>{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Schedule */}
          <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">Today&apos;s Schedule</h2>
              <span className="text-sm text-slate-400">Wednesday, March 4</span>
            </div>
            <div className="divide-y divide-slate-50">
              {appointments.map((appt) => (
                <div
                  key={appt.time + appt.patient}
                  className={`px-6 py-3 flex items-center gap-4 ${
                    appt.status === "open" ? "bg-amber-50" :
                    appt.status === "no-show-risk" ? "bg-red-50" : ""
                  }`}
                >
                  <span className="text-sm text-slate-400 w-16 shrink-0">{appt.time}</span>
                  <div className="flex-1 min-w-0">
                    <div className={`font-medium text-sm ${appt.status === "open" ? "text-amber-600" : "text-slate-900"}`}>
                      {appt.patient}
                    </div>
                    <div className="text-xs text-slate-400">{appt.type}</div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${
                    appt.status === "checked-in" ? "bg-emerald-100 text-emerald-700" :
                    appt.status === "confirmed" ? "bg-blue-100 text-blue-700" :
                    appt.status === "open" ? "bg-amber-100 text-amber-700" :
                    "bg-red-100 text-red-700"
                  }`}>
                    {appt.status === "checked-in" ? "Checked in" :
                     appt.status === "confirmed" ? "Confirmed" :
                     appt.status === "open" ? "⚠ Open" : "⚠ Risk"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Waitlist */}
          <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">Waitlist Intelligence</h2>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">AI Ranked</span>
            </div>

            {notified && (
              <div className={`mx-6 mt-4 p-3 rounded-lg text-sm font-medium transition-all ${
                slotFilled ? "bg-emerald-100 text-emerald-800" : "bg-blue-100 text-blue-800"
              }`}>
                {slotFilled
                  ? `✅ ${notified} confirmed the 10:30 AM slot! Appointment booked.`
                  : `📲 SMS sent to ${notified}... waiting for confirmation.`}
              </div>
            )}

            <div className="divide-y divide-slate-50 mt-2">
              {waitlistPatients.map((p, i) => (
                <div key={p.name} className="px-6 py-4 flex items-center gap-4">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-sm font-bold text-slate-500 shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-slate-900">{p.name}</div>
                    <div className="text-xs text-slate-400">{p.condition} · Waiting {p.waitDays}d · {p.phone}</div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="text-sm font-bold text-emerald-600">{p.score}</div>
                      <div className="text-xs text-slate-400">AI score</div>
                    </div>
                    <button
                      onClick={() => handleNotify(p.name)}
                      disabled={!!notified}
                      className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Notify
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 pb-4">
              <button
                onClick={() => handleNotify(waitlistPatients[0].name)}
                disabled={!!notified}
                className="w-full mt-2 bg-emerald-600 text-white py-3 rounded-lg text-sm font-semibold hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                🤖 Auto-fill next open slot
              </button>
            </div>
          </div>
        </div>

        {/* No-show analytics */}
        <div className="mt-6 bg-white rounded-xl border border-slate-100 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">No-Show Analytics — Last 30 Days</h2>
          <div className="grid grid-cols-4 gap-6">
            {[
              { label: "Total No-Shows", value: "14", change: "-3 vs last month", positive: true },
              { label: "No-Show Rate", value: "8.2%", change: "Industry avg: 14%", positive: true },
              { label: "Revenue at Risk", value: "$1,750", change: "This week", positive: false },
              { label: "Recovered via Waitlist", value: "$3,500", change: "+22% vs last month", positive: true },
            ].map((m) => (
              <div key={m.label}>
                <div className="text-sm text-slate-500 mb-1">{m.label}</div>
                <div className="text-xl font-bold text-slate-900">{m.value}</div>
                <div className={`text-xs mt-1 ${m.positive ? "text-emerald-600" : "text-red-500"}`}>{m.change}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-slate-400 mb-3">This is a live interactive demo</p>
          <Link
            href="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            ← Back to ClinicFlow
          </Link>
        </div>
      </div>
    </div>
  );
}
