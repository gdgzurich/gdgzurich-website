"use client";

import { useState } from "react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const form = event.currentTarget;

    // Run native HTML5 validation
    if (!form.checkValidity()) {
      form.reportValidity();
      return; // don't send if invalid
    }

    setStatus("loading");

    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Failed to send message.");
      }

      setStatus("success");
      form.reset();
    } catch (err: any) {
      setStatus("error");
      setError(
        err?.message ||
          "Something went wrong. Please try again or email us directly."
      );
    }
  }

  return (
    <section
        id="contact"
        className="py-20 relative z-10"
    >
    <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-[#282a2f] mb-3">
            Get in touch
        </h2>
        <p className="text-lg text-[#4a4c52] mb-6">
            Want to collaborate, host a talk, or have a question about GDG on
            Campus Zurich? Drop us a message and we’ll get back to you.
        </p>

        <form
            onSubmit={handleSubmit}
            className="w-full bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4 text-left"
        >

          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-[#374151] mb-1"
            >
              Name <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              name="name"
              required
              className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(66,133,244)] focus:border-transparent"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[#374151] mb-1"
            >
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(66,133,244)] focus:border-transparent"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-[#374151] mb-1"
            >
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(66,133,244)] focus:border-transparent resize-none"
              placeholder="Tell us how you’d like to collaborate, what you’d like to see, or how we can help."
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[rgb(66,133,244)] text-white text-sm font-medium hover:bg-[rgb(51,103,214)] transition-colors disabled:opacity-70"
          >
            {status === "loading" ? "Sending..." : "Send message"}
          </button>

          {status === "success" && (
            <p className="text-sm text-green-600 mt-2">
              Got it! Your message has been sent.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-600 mt-2">{error}</p>
          )}

          <p className="text-xs text-[#9ca3af] mt-3">
            Prefer email? Reach us at{" "}
            <a
              href="mailto:gdgzurich@gmail.com"
              className="text-[rgb(66,133,244)] underline"
            >
              gdgzurich@gmail.com
            </a>
            .
          </p>
        </form>
          </div>
      </div>
    </section>
  );
}
