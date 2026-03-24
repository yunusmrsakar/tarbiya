"use client";

import { useState } from "react";

interface Registration {
  id: string;
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  age: string;
  grade: string;
  emergencyContact: string;
  emergencyPhone: string;
  registeredAt: string;
  paymentStatus: string;
}

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  sentAt: string;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<"registrations" | "messages">(
    "registrations"
  );
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/registrations", {
        headers: { "x-admin-password": password },
      });

      if (!res.ok) {
        setError("Invalid password");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setRegistrations(data);
      setAuthenticated(true);

      // Also fetch messages
      const msgRes = await fetch("/api/admin/messages", {
        headers: { "x-admin-password": password },
      });
      if (msgRes.ok) {
        setMessages(await msgRes.json());
      }
    } catch {
      setError("Failed to connect");
    }
    setLoading(false);
  }

  async function refreshData() {
    setLoading(true);
    try {
      const [regRes, msgRes] = await Promise.all([
        fetch("/api/admin/registrations", {
          headers: { "x-admin-password": password },
        }),
        fetch("/api/admin/messages", {
          headers: { "x-admin-password": password },
        }),
      ]);

      if (regRes.ok) setRegistrations(await regRes.json());
      if (msgRes.ok) setMessages(await msgRes.json());
    } catch {
      setError("Failed to refresh data");
    }
    setLoading(false);
  }

  function exportCSV() {
    if (registrations.length === 0) return;

    const headers = [
      "Student Name",
      "Parent Name",
      "Email",
      "Phone",
      "Age",
      "Grade",
      "Emergency Contact",
      "Emergency Phone",
      "Registered At",
      "Payment Status",
    ];
    const rows = registrations.map((r) => [
      r.studentName,
      r.parentName,
      r.email,
      r.phone,
      r.age,
      r.grade,
      r.emergencyContact,
      r.emergencyPhone,
      new Date(r.registeredAt).toLocaleDateString(),
      r.paymentStatus,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `registrations-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!authenticated) {
    return (
      <>
        <section className="bg-primary text-white py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Admin Dashboard</h1>
          </div>
        </section>
        <section className="py-16 bg-cream">
          <div className="max-w-md mx-auto px-4">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-cream-dark">
              <h2 className="text-xl font-bold text-primary mb-4">
                Admin Login
              </h2>
              <input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
              {error && (
                <p className="text-red-600 text-sm mb-4">{error}</p>
              )}
              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-primary text-white py-2 rounded-lg font-bold hover:bg-primary-dark transition-colors disabled:opacity-50"
              >
                {loading ? "Loading..." : "Login"}
              </button>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="bg-primary text-white py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="flex gap-3">
            <button
              onClick={refreshData}
              disabled={loading}
              className="bg-primary-light text-white px-4 py-2 rounded-lg text-sm hover:bg-white/20 transition-colors"
            >
              {loading ? "Refreshing..." : "Refresh"}
            </button>
            <button
              onClick={exportCSV}
              className="bg-gold text-primary px-4 py-2 rounded-lg text-sm font-bold hover:bg-gold-light transition-colors"
            >
              Export CSV
            </button>
          </div>
        </div>
      </section>

      <section className="py-8 bg-cream min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl p-6 border border-cream-dark text-center">
              <p className="text-3xl font-bold text-primary">
                {registrations.length}
              </p>
              <p className="text-text-light text-sm">Total Registrations</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-cream-dark text-center">
              <p className="text-3xl font-bold text-primary">
                {registrations.filter((r) => r.paymentStatus === "active").length}
              </p>
              <p className="text-text-light text-sm">Active Payments</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-cream-dark text-center">
              <p className="text-3xl font-bold text-primary">
                {messages.length}
              </p>
              <p className="text-text-light text-sm">Messages</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab("registrations")}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                activeTab === "registrations"
                  ? "bg-primary text-white"
                  : "bg-white text-primary border border-cream-dark"
              }`}
            >
              Registrations ({registrations.length})
            </button>
            <button
              onClick={() => setActiveTab("messages")}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                activeTab === "messages"
                  ? "bg-primary text-white"
                  : "bg-white text-primary border border-cream-dark"
              }`}
            >
              Messages ({messages.length})
            </button>
          </div>

          {/* Registrations Table */}
          {activeTab === "registrations" && (
            <div className="bg-white rounded-xl shadow-sm border border-cream-dark overflow-x-auto">
              {registrations.length === 0 ? (
                <p className="p-8 text-center text-text-light">
                  No registrations yet.
                </p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-cream border-b border-cream-dark">
                      <th className="text-left p-3 font-semibold text-primary">
                        Student
                      </th>
                      <th className="text-left p-3 font-semibold text-primary">
                        Parent
                      </th>
                      <th className="text-left p-3 font-semibold text-primary">
                        Email
                      </th>
                      <th className="text-left p-3 font-semibold text-primary">
                        Phone
                      </th>
                      <th className="text-left p-3 font-semibold text-primary">
                        Age
                      </th>
                      <th className="text-left p-3 font-semibold text-primary">
                        Date
                      </th>
                      <th className="text-left p-3 font-semibold text-primary">
                        Payment
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.map((reg) => (
                      <tr
                        key={reg.id}
                        className="border-b border-cream-dark hover:bg-cream/50"
                      >
                        <td className="p-3">{reg.studentName}</td>
                        <td className="p-3">{reg.parentName}</td>
                        <td className="p-3">{reg.email}</td>
                        <td className="p-3">{reg.phone}</td>
                        <td className="p-3">{reg.age}</td>
                        <td className="p-3">
                          {new Date(reg.registeredAt).toLocaleDateString()}
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              reg.paymentStatus === "active"
                                ? "bg-green-100 text-green-700"
                                : reg.paymentStatus === "cancelled"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {reg.paymentStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {/* Messages Table */}
          {activeTab === "messages" && (
            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center text-text-light border border-cream-dark">
                  No messages yet.
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="bg-white rounded-xl p-6 border border-cream-dark"
                  >
                    <div className="flex flex-col sm:flex-row justify-between mb-2">
                      <h3 className="font-bold text-primary">{msg.subject}</h3>
                      <span className="text-xs text-text-light">
                        {new Date(msg.sentAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-text-light mb-2">
                      From: {msg.name} ({msg.email})
                    </p>
                    <p className="text-text">{msg.message}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
