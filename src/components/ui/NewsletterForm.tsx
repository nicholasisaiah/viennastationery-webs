"use client";

import React, { useState, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface NewsletterFormProps {
  variant?: "inline" | "card";
  className?: string;
  source?: string;
}

export function NewsletterForm({
  variant = "inline",
  className = "",
  source = "footer",
}: NewsletterFormProps) {
  const { lang } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "duplicate">("idle");
  const isSubmittingRef = useRef(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || status === "loading") return;

    const cleanEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      setStatus("error");
      return;
    }

    isSubmittingRef.current = true;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, source }),
      });
      if (res.status === 201) {
        setStatus("success");
        setEmail("");
      } else if (res.status === 409) {
        setStatus("duplicate");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      isSubmittingRef.current = false;
    }
  };

  if (variant === "card") {
    return (
      <div
        className={`
          bg-vienna-offwhite/80 backdrop-blur-sm
          rounded-xl md:rounded-2xl
          p-8 md:p-12
          text-center
          shadow-soft
          ${className}
        `}
      >
        <h3 className="font-fredoka font-bold text-vienna-text-heading text-2xl md:text-3xl">
          Keep a little room for inspiration.{" "}
          <span className="text-vienna-rose-light" aria-hidden="true">♡</span>
        </h3>
        <p className="text-vienna-text-muted font-nunito mt-3 text-sm md:text-base max-w-md mx-auto">
          Join our &ldquo;Lovely Letters&rdquo; community for weekly creative prompts,
          stationery launches, and quiet inspiration delivered to your inbox.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6 max-w-md mx-auto"
          aria-label="Newsletter signup"
        >
          <label htmlFor="newsletter-email-card" className="sr-only">
            Your email address
          </label>
          <input
            id="newsletter-email-card"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            placeholder="Your email address..."
            className="
              w-full sm:flex-1
              px-5 py-3
              rounded-pill
              border border-vienna-lavender
              bg-white
              text-vienna-text-dark text-sm
              font-nunito
              placeholder:text-vienna-text-light
              focus:outline-none focus:ring-2 focus:ring-vienna-rose focus:border-transparent
              transition-shadow duration-200
            "
            required
            aria-describedby={status !== "idle" ? "newsletter-status-card" : undefined}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="
              px-7 py-3
              bg-vienna-rose text-white
              font-outfit font-semibold text-sm
              rounded-pill
              hover:bg-vienna-rose-dark
              transition-colors duration-200
              focus-visible:ring-2 focus-visible:ring-vienna-rose focus-visible:ring-offset-2
              cursor-pointer disabled:opacity-50
            "
          >
            {status === "loading" ? (lang === "id" ? "Memuat..." : "Loading...") : "Join the Journal"}
          </button>
        </form>

        {status !== "idle" && status !== "loading" && (
          <p
            id="newsletter-status-card"
            className={`text-sm mt-3 font-nunito px-4 py-2 rounded-xl inline-block ${
              status === "success"
                ? "bg-green-50 border border-green-200 text-green-700 font-semibold"
                : status === "duplicate"
                ? "bg-amber-50 border border-amber-300 text-amber-800 font-semibold"
                : "bg-red-50 border border-red-200 text-red-600"
            }`}
            role="status"
            aria-live="polite"
          >
            {status === "success"
              ? lang === "id"
                ? "♡ Terima kasih sudah berlangganan! Email kamu berhasil terdaftar."
                : "♡ Thank you for subscribing! Your email is now registered."
              : status === "duplicate"
              ? lang === "id"
                ? "⚠️ Email ini sudah digunakan / sudah subscribe sebelumnya!"
                : "⚠️ This email is already used / already subscribed!"
              : lang === "id"
              ? "Terjadi kesalahan. Silakan coba lagi."
              : "Something went wrong. Please try again."}
          </p>
        )}
      </div>
    );
  }

  // Inline variant (footer)
  return (
    <div className={className}>
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2"
        aria-label="Newsletter signup"
      >
        <label htmlFor="newsletter-email-inline" className="sr-only">
          {lang === "id" ? "Alamat email kamu" : "Your email address"}
        </label>
        <input
          id="newsletter-email-inline"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder={lang === "id" ? "Email kamu..." : "Your email..."}
          className="
            flex-1 min-w-0
            px-4 py-2.5
            rounded-pill
            border border-vienna-lavender
            bg-white
            text-vienna-text-dark text-sm
            font-nunito
            placeholder:text-vienna-text-light
            focus:outline-none focus:ring-2 focus:ring-vienna-rose focus:border-transparent
            transition-shadow duration-200
          "
          required
          aria-describedby={status !== "idle" && status !== "loading" ? "newsletter-status-inline" : undefined}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="
            w-10 h-10 flex-shrink-0
            flex items-center justify-center
            bg-vienna-rose text-white
            rounded-full
            hover:bg-vienna-rose-dark
            transition-colors duration-200
            focus-visible:ring-2 focus-visible:ring-vienna-rose focus-visible:ring-offset-2
            cursor-pointer disabled:opacity-50
          "
          aria-label="Subscribe to newsletter"
        >
          {status === "loading" ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-spin"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          )}
        </button>
      </form>

      {status !== "idle" && status !== "loading" && (
        <p
          id="newsletter-status-inline"
          className={`text-xs mt-2.5 font-nunito px-3 py-2 rounded-xl ${
            status === "success"
              ? "bg-green-50 border border-green-200 text-green-700 font-semibold"
              : status === "duplicate"
              ? "bg-amber-50 border border-amber-300 text-amber-800 font-semibold"
              : "bg-red-50 border border-red-200 text-red-600"
          }`}
          role="status"
          aria-live="polite"
        >
          {status === "success"
            ? lang === "id"
              ? "♡ Terima kasih sudah berlangganan! Email kamu berhasil terdaftar."
              : "♡ Thank you for subscribing! Your email is now registered."
            : status === "duplicate"
            ? lang === "id"
              ? "⚠️ Email ini sudah digunakan / sudah subscribe sebelumnya!"
              : "⚠️ This email is already used / already subscribed!"
            : lang === "id"
            ? "Terjadi kesalahan. Silakan coba lagi."
            : "Something went wrong. Please try again."}
        </p>
      )}
    </div>
  );
}
