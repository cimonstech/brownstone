"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interestType, setInterestType] = useState("Private Residence");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          interestType,
          message: message.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setInterestType("Private Residence");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <section id="contact" className="bg-ivory py-24 px-4 md:px-20">
      <div className="max-w-[600px] mx-auto">
        <div className="text-center mb-12">
          <h3 className="serif-heading text-3xl text-primary mb-4">
            Inquire About Representation
          </h3>
          <p className="text-taupe">
            Submit your interest for our upcoming residential developments.
          </p>
        </div>

        {status === "success" && (
          <div className="mb-8 p-6 rounded-lg bg-primary/5 border border-primary/10 text-primary text-center">
            <p className="font-medium">Thank you.</p>
            <p className="text-sm mt-1 text-taupe">
              We have received your details. Check your inbox for a confirmation
              and we will be in touch shortly.
            </p>
          </div>
        )}

        {status === "error" && (
          <div className="mb-8 p-6 rounded-lg bg-red-50 border border-red-200 text-red-800 text-center text-sm">
            {errorMessage}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold">
                Full Name
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-transparent border-b border-primary/20 border-x-0 border-t-0 p-3 focus:ring-0 focus:border-primary placeholder:text-taupe/40 focus:outline-none"
                placeholder="cimons tista"
                type="text"
                disabled={status === "loading"}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold">
                Email Address
              </label>
              <input
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-b border-primary/20 border-x-0 border-t-0 p-3 focus:ring-0 focus:border-primary placeholder:text-taupe/40 focus:outline-none"
                placeholder="cimons@example.com"
                type="email"
                disabled={status === "loading"}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-primary font-bold">
              Interest Type
            </label>
            <select
              value={interestType}
              onChange={(e) => setInterestType(e.target.value)}
              className="bg-transparent border-b border-primary/20 border-x-0 border-t-0 p-3 focus:ring-0 focus:border-primary focus:outline-none appearance-none cursor-pointer"
              disabled={status === "loading"}
            >
              <option>Private Residence</option>
              <option>Investment Partnership</option>
              <option>Commercial Development</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-primary font-bold">
              Message (Optional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="bg-transparent border-b border-primary/20 border-x-0 border-t-0 p-3 focus:ring-0 focus:border-primary placeholder:text-taupe/40 resize-none focus:outline-none"
              placeholder="Tell us about your project"
              rows={3}
              disabled={status === "loading"}
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full h-14 bg-primary text-ivory font-bold text-base hover:shadow-lg hover:shadow-primary/20 transition-all mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
            style={{ borderRadius: "60px" }}
          >
            {status === "loading" ? "Sending…" : "Request Private Access"}
          </button>
        </form>
      </div>
    </section>
  );
}
