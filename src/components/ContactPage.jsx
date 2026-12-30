import React, { useState } from "react";
import { Mail, Send, CheckCircle2, Info } from "lucide-react";
import { GithubIcon } from "./icons/SocialIcons";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Contact & Support
        </span>
        <h1 className="font-heading text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Get in Touch
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Have feedback, feature ideas, or questions about exporting your Resume PDF or Portfolio ZIP? Send a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <div className="text-xs font-bold text-slate-900 dark:text-white">Local-First Privacy</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No personal data is uploaded to third-party servers from this contact widget.
            </p>
          </div>

          <a
            href="https://github.com/lokeshxt26/resumeportal"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition space-y-1.5"
          >
            <GithubIcon className="w-5 h-5 text-slate-800 dark:text-slate-200" />
            <div className="text-xs font-bold text-slate-900 dark:text-white">GitHub Repository</div>
            <p className="text-xs text-blue-600 dark:text-blue-400 break-all">
              github.com/lokeshxt26/resumeportal
            </p>
          </a>
        </div>

        <div className="md:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs">
          {sent ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <h2 className="font-bold text-lg text-slate-900 dark:text-white">Message Prepared</h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                Thank you, <strong>{name}</strong>. Because this app runs locally without tracking servers, you can also open your email client or file an issue directly on GitHub.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <a
                  href={`mailto:?subject=${encodeURIComponent(subject || "ResumePortal Inquiry")}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
                >
                  Open Email App
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setEmail("");
                    setSubject("");
                    setMessage("");
                  }}
                  className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="app-input w-full px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="app-input w-full px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="How can we help?"
                  className="app-input w-full px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="app-input w-full p-3 text-sm"
                />
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" />
                  Client-side only
                </span>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
