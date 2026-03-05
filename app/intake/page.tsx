"use client";

import Link from "next/link";
import { useState } from "react";

export default function IntakePage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", dob: "", phone: "", email: "",
    insurance: "", memberId: "", groupNumber: "",
    reasonForVisit: "", symptoms: "", severity: "3",
    currentMedications: "", allergies: "", lastVisit: "",
    emergencyName: "", emergencyPhone: "",
  });

  const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const inputCls = "w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
  const labelCls = "block text-sm font-medium text-slate-700 mb-1.5";

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-slate-100 p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">✅</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">All set, {form.firstName}!</h2>
          <p className="text-slate-500 mb-6">Your intake form has been submitted. Dr. Chen&apos;s team will review it before your appointment.</p>
          <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-600 text-left space-y-2 mb-6">
            <div><span className="font-medium">Name:</span> {form.firstName} {form.lastName}</div>
            <div><span className="font-medium">Reason:</span> {form.reasonForVisit || "Not provided"}</div>
            <div><span className="font-medium">Insurance:</span> {form.insurance || "Not provided"}</div>
          </div>
          <Link href="/demo" className="block w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors text-sm">
            View Clinic Dashboard →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">CF</span>
            </div>
            <span className="text-sm text-slate-500">Powered by ClinicFlow</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Patient Intake Form</h1>
          <p className="text-sm text-slate-500 mt-1">Riverside Family Practice — Dr. Sarah Chen</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1 flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                step > s ? "bg-emerald-500 text-white" :
                step === s ? "bg-blue-600 text-white" :
                "bg-slate-200 text-slate-400"
              }`}>
                {step > s ? "✓" : s}
              </div>
              {s < 3 && <div className={`flex-1 h-1 rounded ${step > s ? "bg-emerald-400" : "bg-slate-200"}`} />}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          {/* Step 1: Personal */}
          {step === 1 && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-5">Personal Information</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>First Name</label>
                    <input className={inputCls} placeholder="Jane" value={form.firstName} onChange={e => update("firstName", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelCls}>Last Name</label>
                    <input className={inputCls} placeholder="Smith" value={form.lastName} onChange={e => update("lastName", e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Date of Birth</label>
                  <input type="date" className={inputCls} value={form.dob} onChange={e => update("dob", e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Phone Number</label>
                  <input className={inputCls} placeholder="(503) 555-0100" value={form.phone} onChange={e => update("phone", e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Email Address</label>
                  <input type="email" className={inputCls} placeholder="jane@example.com" value={form.email} onChange={e => update("email", e.target.value)} />
                </div>
                <div className="border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-semibold text-slate-700 mb-3">Insurance Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className={labelCls}>Insurance Provider</label>
                      <select className={inputCls} value={form.insurance} onChange={e => update("insurance", e.target.value)}>
                        <option value="">Select provider...</option>
                        <option>Blue Cross Blue Shield</option>
                        <option>Aetna</option>
                        <option>UnitedHealthcare</option>
                        <option>Cigna</option>
                        <option>Kaiser Permanente</option>
                        <option>Medicare</option>
                        <option>Medicaid</option>
                        <option>Self-pay</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={labelCls}>Member ID</label>
                        <input className={inputCls} placeholder="ABC123456" value={form.memberId} onChange={e => update("memberId", e.target.value)} />
                      </div>
                      <div>
                        <label className={labelCls}>Group Number</label>
                        <input className={inputCls} placeholder="GRP7890" value={form.groupNumber} onChange={e => update("groupNumber", e.target.value)} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Visit */}
          {step === 2 && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-5">Visit Information</h2>
              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Primary Reason for Visit</label>
                  <textarea
                    className={inputCls + " resize-none"}
                    rows={3}
                    placeholder="Describe why you're coming in today..."
                    value={form.reasonForVisit}
                    onChange={e => update("reasonForVisit", e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Current Symptoms</label>
                  <textarea
                    className={inputCls + " resize-none"}
                    rows={3}
                    placeholder="List any symptoms you're experiencing..."
                    value={form.symptoms}
                    onChange={e => update("symptoms", e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Symptom Severity (1 = mild, 10 = severe): <span className="text-blue-600 font-bold">{form.severity}</span></label>
                  <input
                    type="range" min="1" max="10" className="w-full accent-blue-600"
                    value={form.severity} onChange={e => update("severity", e.target.value)}
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                    <span>Mild</span><span>Moderate</span><span>Severe</span>
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Current Medications</label>
                  <textarea
                    className={inputCls + " resize-none"}
                    rows={2}
                    placeholder="List all current medications and dosages..."
                    value={form.currentMedications}
                    onChange={e => update("currentMedications", e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Known Allergies</label>
                  <input className={inputCls} placeholder="e.g. Penicillin, Latex, None" value={form.allergies} onChange={e => update("allergies", e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Date of Last Visit (if applicable)</label>
                  <input type="date" className={inputCls} value={form.lastVisit} onChange={e => update("lastVisit", e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Emergency */}
          {step === 3 && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-5">Emergency Contact & Consent</h2>
              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Emergency Contact Name</label>
                  <input className={inputCls} placeholder="John Smith" value={form.emergencyName} onChange={e => update("emergencyName", e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Emergency Contact Phone</label>
                  <input className={inputCls} placeholder="(503) 555-0150" value={form.emergencyPhone} onChange={e => update("emergencyPhone", e.target.value)} />
                </div>
                <div className="border-t border-slate-100 pt-4 space-y-3">
                  <h3 className="text-sm font-semibold text-slate-700">Consent & Authorization</h3>
                  {[
                    "I consent to receive medical treatment at this facility",
                    "I authorize release of medical information as required for billing",
                    "I understand my financial responsibility for services rendered",
                    "I consent to receive appointment reminders via SMS and email",
                  ].map((consent) => (
                    <label key={consent} className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" className="mt-0.5 accent-blue-600" defaultChecked />
                      <span className="text-sm text-slate-600">{consent}</span>
                    </label>
                  ))}
                </div>
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-blue-500 mt-0.5">🔒</span>
                    <div>
                      <div className="text-sm font-medium text-blue-900">HIPAA Protected</div>
                      <div className="text-xs text-blue-700 mt-1">Your information is encrypted and protected under HIPAA regulations. We never sell or share your health data.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-6 pt-4 border-t border-slate-100">
            {step > 1 ? (
              <button onClick={() => setStep(s => s - 1)} className="text-slate-500 hover:text-slate-700 text-sm font-medium transition-colors">
                ← Back
              </button>
            ) : <div />}
            {step < 3 ? (
              <button
                onClick={() => setStep(s => s + 1)}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={() => setSubmitted(true)}
                className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors"
              >
                Submit Intake Form ✓
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-4">
          Step {step} of 3 · Takes about 4 minutes to complete
        </p>
      </div>
    </div>
  );
}
