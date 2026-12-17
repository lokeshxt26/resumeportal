import React, { useState } from "react";
import {
  FileText, Lock, Mail, User, Sparkles, ArrowRight,
  Database, ShieldCheck, FileCheck2, Eye, EyeOff, Loader2, Layers
} from "lucide-react";
import { api, setToken } from "../utils/api";

export default function AuthGatePage({ onAuthenticated }) {
  const [mode, setMode] = useState("login"); // 'login' | 'register'
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }
    if (mode === "register" && !name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    setLoading(true);
    try {
      const res =
        mode === "register"
          ? await api.register({ name: name.trim(), email: email.trim(), password })
          : await api.login({ email: email.trim(), password });

      setToken(res.token);
      onAuthenticated(res.user);
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await api.demoLogin();
      setToken(res.token);
      onAuthenticated(res.user);
    } catch (err) {
      setError(err.message || "Failed to connect to demo account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col lg:flex-row">
      {/* Left Hero / Branding Showcase */}
      <div className="lg:w-[54%] relative overflow-hidden p-8 sm:p-12 lg:p-16 flex flex-col justify-between bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 border-b lg:border-b-0 lg:border-r border-white/10">
        {/* Background Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-600/25 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-violet-600/20 blur-3xl pointer-events-none" />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-tight text-white">Resumify</span>
              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Cloud Studio
              </span>
            </div>
            <p className="text-xs text-slate-400">ATS Resume Builder & Secure PDF Vault</p>
          </div>
        </div>

        {/* Hero Headline */}
        <div className="relative z-10 my-10 lg:my-0 space-y-6 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-indigo-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Sign in required to build, save & store your resume PDFs</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
            Craft Company-Grade Resumes.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-300 to-amber-300">
              Saved Forever.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Every resume you fill and every PDF you download is securely persisted in our SQLite database under your personal account—access your edits and stored PDFs anytime.
          </p>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <Database className="w-5 h-5 text-indigo-400 mb-2" />
              <h3 className="text-sm font-bold text-white">Persistent SQLite Database</h3>
              <p className="text-xs text-slate-400 mt-1">
                Account login credentials, resume edits & themes auto-saved in real time.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <FileCheck2 className="w-5 h-5 text-emerald-400 mb-2" />
              <h3 className="text-sm font-bold text-white">Stored PDF Vault</h3>
              <p className="text-xs text-slate-400 mt-1">
                Every downloaded PDF is archived in your account to preview or re-download anytime.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <Layers className="w-5 h-5 text-amber-400 mb-2" />
              <h3 className="text-sm font-bold text-white">7 Premium Designs</h3>
              <p className="text-xs text-slate-400 mt-1">
                Luxe Gradient, Executive Midnight, Corporate ATS, Modern Tech & Split layouts.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <Sparkles className="w-5 h-5 text-pink-400 mb-2" />
              <h3 className="text-sm font-bold text-white">Clickable Social Links</h3>
              <p className="text-xs text-slate-400 mt-1">
                GitHub, LinkedIn, Instagram & project demos stay active and clickable.
              </p>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="relative z-10 text-xs text-slate-500 flex items-center justify-between">
          <span>Resumify Resume Portal © 2026</span>
          <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Database Online
          </span>
        </div>
      </div>

      {/* Right Side: Login / Register Gate Card */}
      <div className="lg:w-[46%] flex items-center justify-center p-6 sm:p-10 bg-slate-950">
        <div className="w-full max-w-md bg-white text-slate-900 rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
          {/* Card Header */}
          <div className="p-7 pb-5 border-b border-slate-100 bg-slate-50/70">
            <h2 className="text-2xl font-black tracking-tight text-slate-900">
              {mode === "login" ? "Sign in to your account" : "Create your free account"}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {mode === "login"
                ? "Log in to fill resumes, manage designs, and access your saved PDFs."
                : "Register once to store all your resumes and PDF downloads safely."}
            </p>

            {/* Mode Switcher */}
            <div className="flex rounded-xl bg-slate-200/70 p-1 mt-5">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
                  mode === "login"
                    ? "bg-white text-indigo-700 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
                  mode === "register"
                    ? "bg-white text-indigo-700 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Create Account
              </button>
            </div>
          </div>

          {/* Form Body */}
          <div className="p-7 space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Lokesh Kumar"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden bg-white"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden bg-white"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-2.5 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden bg-white"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 p-0.5"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-indigo-500/25 transition active:scale-95 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>{mode === "login" ? "Sign In & Open Builder" : "Create Account & Start"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Account */}
            <div className="pt-4 border-t border-slate-100">
              <button
                type="button"
                disabled={loading}
                onClick={handleDemoLogin}
                className="w-full py-2.5 px-4 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300/80 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Quick Demo Account Login</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <p className="text-[11px] text-center text-slate-400 mt-2">
                Instant access with a sample DB-backed profile (`karthik.verma@example.com`).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
