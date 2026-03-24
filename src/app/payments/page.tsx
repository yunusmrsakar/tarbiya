"use client";

import { useState, type FormEvent } from "react";

export default function PaymentsPage() {
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    email: "",
    numberOfStudents: "1",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const totalAmount =
    parseInt(formData.numberOfStudents || "1", 10) * 120;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/create-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          amount: totalAmount,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create subscription");
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        setStatus("success");
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong"
      );
      setStatus("error");
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Payments</h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Set up convenient automatic monthly payments for your tuition.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Payment Info */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">
                Tuition Details
              </h2>
              <div className="bg-white rounded-xl p-6 border border-cream-dark mb-6">
                <div className="text-center mb-6">
                  <p className="text-4xl font-bold text-primary">$120</p>
                  <p className="text-text-light">per student / month</p>
                </div>
                <div className="space-y-3 text-sm text-text-light">
                  <div className="flex items-center gap-2">
                    <span className="text-primary">&#10003;</span>
                    <span>Automatic monthly recurring payments</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary">&#10003;</span>
                    <span>Secure payment processing via Stripe</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary">&#10003;</span>
                    <span>Automatic payment receipts via email</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary">&#10003;</span>
                    <span>Cancel or modify anytime</span>
                  </div>
                </div>
              </div>

              <h3 className="text-lg font-bold text-primary mb-3">
                Accepted Payment Methods
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white rounded-lg p-4 border border-cream-dark text-center">
                  <p className="font-semibold text-primary">Credit / Debit Card</p>
                  <p className="text-xs text-text-light mt-1">
                    Visa, Mastercard, Amex
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-cream-dark text-center">
                  <p className="font-semibold text-primary">
                    ACH Bank Transfer
                  </p>
                  <p className="text-xs text-text-light mt-1">
                    Direct from bank account
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">
                Set Up Monthly Payment
              </h2>
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-cream-dark space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">
                    Student Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) =>
                      setFormData({ ...formData, studentName: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">
                    Parent / Guardian Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) =>
                      setFormData({ ...formData, parentName: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">
                    Number of Students *
                  </label>
                  <select
                    value={formData.numberOfStudents}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        numberOfStudents: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n} student{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Total */}
                <div className="bg-cream rounded-lg p-4 text-center">
                  <p className="text-sm text-text-light">Monthly Total</p>
                  <p className="text-3xl font-bold text-primary">
                    ${totalAmount}
                  </p>
                  <p className="text-xs text-text-light mt-1">
                    Billed automatically each month
                  </p>
                </div>

                {status === "error" && (
                  <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
                    {errorMessage || "Something went wrong. Please try again."}
                  </div>
                )}

                {status === "success" && (
                  <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm">
                    Payment setup successful! Check your email for confirmation.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-gold text-primary py-3 rounded-lg font-bold text-lg hover:bg-gold-light transition-colors disabled:opacity-50"
                >
                  {status === "loading"
                    ? "Processing..."
                    : `Set Up Monthly Payment — $${totalAmount}/mo`}
                </button>

                <p className="text-xs text-text-light text-center">
                  You will be redirected to Stripe&apos;s secure checkout to
                  complete your payment setup. Your payment information is never
                  stored on our servers.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
