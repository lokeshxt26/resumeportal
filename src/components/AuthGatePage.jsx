import React, { useState, useEffect } from "react";
import {
  FileText, Lock, Mail, User, ArrowRight,
  Database, ShieldCheck, FileCheck2, Eye, EyeOff, Loader2, CheckCircle2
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
  const [successMsg, setSuccessMsg] = useState("");
  const [dbHealth, setDbHealth] = useState({ ok: true, label: "Checking database...", lanUrls: [] });

  useEffect(() => {
    api.checkHealth().then(setDbHealth);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }
    if (mode === "register") {
      if (!name.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters long.");
        return;
      }
    }

    setLoading(true);
    try {
      const res =
        mode === "register"
          ? await api.register({ name: name.trim(), email: email.trim(), password })
          : await api.login({ email: email.trim(), password });

      setToken(res.token);
      if (mode === "register") {
        setSuccessMsg("Account created! Opening your Resume Builder...");
      }
      onAuthenticated(res.user);
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Left Information Column */}
      <div className="lg:w-[46%] bg-slate-900 text-white p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <span className="font-heading text-lg font-bold tracking-tight">ResumePortal</span>
        </div>

        <div className="my-8 lg:my-0 space-y-5 max-w-md">
          <h1 className="font-heading text-2xl sm:text-3xl font-bold leading-snug text-white">
            Build, save, and manage your resumes from any device.
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Sign in to create your resume from scratch, choose from clean professional templates, and keep your data and PDFs securely stored in your account.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3">
              <Database className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Centralized Account Storage</div>
                <p className="text-xs text-slate-400">Your credentials and saved resumes sync across desktop and mobile.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Encrypted Authentication</div>
                <p className="text-xs text-slate-400">Passwords are securely hashed with bcrypt and protected by session tokens.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileCheck2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Direct PDF Export & Archive</div>
                <p className="text-xs text-slate-400">Download print-ready A4 PDFs and access them anytime in your PDF Vault.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${dbHealth.ok ? "bg-emerald-400" : "bg-red-400"}`} />
            <span>{dbHealth.label}</span>
          </div>
          {dbHealth.lanUrls && dbHealth.lanUrls.length > 0 && (
            <span className="text-[11px] font-mono text-slate-300 break-all">
              Mobile Wi-Fi: {dbHealth.lanUrls[0]}
            </span>
          )}
        </div>
      </div>

      {/* Right Authentication Card */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 sm:p-8 pb-5 border-b border-slate-100">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
              {mode === "login" ? "Sign in to your account" : "Create your account"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {mode === "login"
                ? "Enter your registered email and password to continue."
                : "Register once to build and save resumes across devices."}
            </p>

            {/* Tab Switcher */}
            <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl mt-5">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError("");
                  setSuccessMsg("");
                }}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition ${
                  mode === "login"
                    ? "bg-white text-slate-900 shadow-xs"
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
                  setSuccessMsg("");
                }}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition ${
                  mode === "register"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Create Account
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 pt-6 space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 font-medium">
                {error}
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-700 font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      className="w-full pl-10 pr-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full pl-10 pr-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={mode === "register" ? "At least 6 characters" : "Enter your password"}
                    autoComplete={mode === "register" ? "new-password" : "current-password"}
                    className="w-full pl-10 pr-10 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 p-1"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{mode === "register" ? "Creating Account..." : "Signing In..."}</span>
                  </>
                ) : (
                  <>
                    <span>{mode === "login" ? "Sign In" : "Create Account"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
