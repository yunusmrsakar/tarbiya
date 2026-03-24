"use client";

import { useState, type FormEvent } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to send");
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Have questions? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">
                Get in Touch
              </h2>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 border border-cream-dark">
                  <h3 className="font-bold text-primary mb-2">Location</h3>
                  <p className="text-text-light">Twin Cities, Minnesota</p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-cream-dark">
                  <h3 className="font-bold text-primary mb-2">Email</h3>
                  <a
                    href="mailto:info@tarbiyainstitute.org"
                    className="text-primary hover:text-gold transition-colors"
                  >
                    info@tarbiyainstitute.org
                  </a>
                </div>
                <div className="bg-white rounded-xl p-6 border border-cream-dark">
                  <h3 className="font-bold text-primary mb-2">Phone</h3>
                  <a
                    href="tel:+16125551234"
                    className="text-primary hover:text-gold transition-colors"
                  >
                    (612) 555-1234
                  </a>
                </div>
                <div className="bg-white rounded-xl p-6 border border-cream-dark">
                  <h3 className="font-bold text-primary mb-2">Class Hours</h3>
                  <p className="text-text-light">
                    Weekends: 9:00 AM – 12:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">
                Send a Message
              </h2>
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-cream-dark space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">
                    Email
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
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                  />
                </div>

                {status === "success" && (
                  <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm">
                    Message sent successfully! We&apos;ll get back to you soon.
                  </div>
                )}
                {status === "error" && (
                  <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
                    Something went wrong. Please try again or contact us
                    directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-dark transition-colors disabled:opacity-50"
                >
                  {status === "loading" ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
