import React, { useState, useEffect } from "react";
import {
  FileText, Lock, Mail, User, ArrowRight,
  Database, ShieldCheck, FileCheck2, Eye, EyeOff, Loader2,
  Smartphone, Laptop, Cloud, Settings2, Check
} from "lucide-react";
import { api, setToken } from "../utils/api";
import { getSupabaseConfig, saveSupabaseConfig } from "../utils/supabaseClient";

export default function AuthGatePage({ onAuthenticated }) {
  const [mode, setMode] = useState("login"); // 'login' | 'register'
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // DB Health & Cloud Sync Configuration
  const [dbHealth, setDbHealth] = useState({ ok: true, mode: "checking", label: "Checking database...", lanUrls: [] });
  const [showCloudModal, setShowCloudModal] = useState(false);
  const existingCfg = getSupabaseConfig();
  const [sbUrl, setSbUrl] = useState(existingCfg?.url || "");
  const [sbKey, setSbKey] = useState(existingCfg?.anonKey || "");

  const refreshHealth = async () => {
    const status = await api.checkHealth();
    setDbHealth(status);
  };

  useEffect(() => {
    refreshHealth();
  }, []);

  const handleSaveCloudConfig = (e) => {
    e.preventDefault();
    saveSupabaseConfig(sbUrl, sbKey);
    setShowCloudModal(false);
    refreshHealth();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email address and password.");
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
      setError(err.message || "Authentication failed. Please check your credentials.");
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
      setError(err.message || "Unable to open demo account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-stone-900 flex flex-col lg:flex-row">
      {/* Left Classic Editorial Panel */}
      <div className="lg:w-[52%] bg-[#132238] text-[#FAF9F6] p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#264B7F]/40">
        {/* Subtle Classic Watermark Crest */}
        <div className="absolute right-8 top-8 opacity-[0.04] pointer-events-none select-none">
          <FileText className="w-80 h-80" />
        </div>

        {/* Classic Header Wordmark */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-lg bg-[#1B365D] border border-[#B5943C]/60 flex items-center justify-center shadow-sm">
              <FileText className="w-5 h-5 text-[#F5EEDB]" />
            </div>
            <div>
              <span className="font-editorial text-2xl font-bold tracking-tight text-white">
                Resumify
              </span>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#B5943C] font-semibold">
                Executive Resume Atelier
              </p>
            </div>
          </div>

          {/* Cloud Sync Config Button */}
          <button
            type="button"
            onClick={() => setShowCloudModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-medium text-stone-200 transition"
            title="Configure Cross-Device Cloud Database (Supabase)"
          >
            <Cloud className="w-3.5 h-3.5 text-[#B5943C]" />
            <span className="hidden sm:inline">
              {dbHealth.mode === "cloud-supabase" ? "Cloud DB Active" : "Cloud Setup"}
            </span>
          </button>
        </div>

        {/* Editorial Headline */}
        <div className="relative z-10 my-10 lg:my-0 max-w-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-[1px] w-10 bg-[#B5943C]" />
            <span className="text-xs uppercase tracking-[0.22em] text-[#F5EEDB] font-semibold">
              Timeless Craftsmanship
            </span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-bold leading-[1.15] text-white">
            Distinguished Resumes,{" "}
            <span className="italic font-normal text-[#F5EEDB]">
              Accessible Everywhere.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-stone-300 leading-relaxed font-light">
            Sign in to compose company-standard resumes, archive every generated PDF in your personal vault, and access your credentials seamlessly across mobile and desktop.
          </p>

          {/* Classic Feature Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F5EEDB]">
                <Database className="w-4 h-4 text-[#B5943C]" />
                <span>Persistent Account Vault</span>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed">
                Login details, resumes & edits remain safely preserved in the database.
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F5EEDB]">
                <FileCheck2 className="w-4 h-4 text-[#B5943C]" />
                <span>Archived PDF Library</span>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed">
                Every exported PDF is stored automatically for instant preview & download.
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F5EEDB]">
                <div className="flex items-center gap-0.5 text-[#B5943C]">
                  <Laptop className="w-3.5 h-3.5" />
                  <Smartphone className="w-3 h-3" />
                </div>
                <span>Mobile & Desktop Ready</span>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed">
                Responsive studio & shared database access across your devices.
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F5EEDB]">
                <ShieldCheck className="w-4 h-4 text-[#B5943C]" />
                <span>7 Executive Templates</span>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed">
                Curated corporate & technical formats with clickable LinkedIn & GitHub links.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar (with LAN Mobile URL if running locally) */}
        <div className="relative z-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${dbHealth.ok ? "bg-emerald-400" : "bg-amber-400"}`} />
            <span className="text-stone-300 font-medium">{dbHealth.label}</span>
          </div>
          {dbHealth.lanUrls && dbHealth.lanUrls.length > 0 && (
            <div className="text-[11px] text-[#F5EEDB]/80 font-mono">
              Mobile Wi-Fi URL: <span className="underline">{dbHealth.lanUrls[0]}</span>
            </div>
          )}
        </div>
      </div>

      {/* Right Classic Auth Card */}
      <div className="lg:w-[48%] flex items-center justify-center p-6 sm:p-12 bg-[#F7F5F0]">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_12px_40px_-15px_rgba(19,34,56,0.14)] border border-stone-200 overflow-hidden">
          <div className="p-8 pb-6 border-b border-stone-100">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A7B2C] font-bold mb-1">
              Member Portal
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="text-xs text-stone-500 mt-1.5">
              {mode === "login"
                ? "Sign in with your email and password to access your resumes."
                : "Register once to save your credentials, resumes, and PDF archive."}
            </p>

            {/* Classic Tab Selector */}
            <div className="grid grid-cols-2 gap-1 bg-stone-100 p-1 rounded-xl mt-5 border border-stone-200">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
                className={`py-2 text-xs font-semibold rounded-lg transition ${
                  mode === "login"
                    ? "bg-white text-[#1B365D] shadow-xs border border-stone-200/80"
                    : "text-stone-500 hover:text-stone-800"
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
                className={`py-2 text-xs font-semibold rounded-lg transition ${
                  mode === "register"
                    ? "bg-white text-[#1B365D] shadow-xs border border-stone-200/80"
                    : "text-stone-500 hover:text-stone-800"
                }`}
              >
                Create Account
              </button>
            </div>
          </div>

          <div className="p-8 pt-6 space-y-5">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && (
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Lokesh Kumar"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:ring-2 focus:ring-[#1B365D] focus:border-[#1B365D] outline-hidden bg-[#FAF9F6]/50"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:ring-2 focus:ring-[#1B365D] focus:border-[#1B365D] outline-hidden bg-[#FAF9F6]/50"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 4 characters"
                    className="w-full pl-10 pr-10 py-2.5 text-sm border border-stone-300 rounded-xl focus:ring-2 focus:ring-[#1B365D] focus:border-[#1B365D] outline-hidden bg-[#FAF9F6]/50"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700 p-0.5"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-[#1B365D] hover:bg-[#132238] text-white font-semibold text-sm rounded-xl shadow-sm transition active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Please wait...</span>
                  </>
                ) : (
                  <>
                    <span>{mode === "login" ? "Sign In to Atelier" : "Register & Enter Atelier"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Classic Divider */}
            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-stone-200" />
              <span className="shrink mx-3 text-[11px] uppercase tracking-wider text-stone-400 font-medium">
                Or
              </span>
              <div className="flex-grow border-t border-stone-200" />
            </div>

            {/* Instant Demo Button */}
            <button
              type="button"
              disabled={loading}
              onClick={handleDemoLogin}
              className="w-full py-2.5 px-4 bg-[#FAF9F6] hover:bg-[#F5EEDB]/60 text-stone-800 border border-stone-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition"
            >
              <span>Preview with Demo Executive Account</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#9A7B2C]" />
            </button>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setShowCloudModal(true)}
                className="text-[11px] text-stone-500 hover:text-[#1B365D] underline inline-flex items-center gap-1"
              >
                <Settings2 className="w-3 h-3" />
                <span>Connect Supabase Cloud DB for global Mobile + Laptop sync</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cloud Database Config Modal (Supabase) */}
      {showCloudModal && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowCloudModal(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#132238] text-white p-5">
              <h3 className="font-editorial text-lg font-bold flex items-center gap-2">
                <Cloud className="w-5 h-5 text-[#B5943C]" />
                Cross-Device Cloud Database (Supabase)
              </h3>
              <p className="text-xs text-stone-300 mt-1">
                Connect a Supabase project to sync logins, resumes, and PDFs across any mobile or laptop worldwide.
              </p>
            </div>
            <form onSubmit={handleSaveCloudConfig} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Supabase Project URL
                </label>
                <input
                  type="url"
                  value={sbUrl}
                  onChange={(e) => setSbUrl(e.target.value)}
                  placeholder="https://xyzcompany.supabase.co"
                  className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg outline-hidden focus:ring-2 focus:ring-[#1B365D]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Supabase Anon Public Key
                </label>
                <input
                  type="text"
                  value={sbKey}
                  onChange={(e) => setSbKey(e.target.value)}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..."
                  className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg outline-hidden focus:ring-2 focus:ring-[#1B365D]"
                />
              </div>
              <p className="text-[11px] text-stone-500">
                Leave blank to use the built-in Express + SQLite Server Database. Run <code className="bg-stone-100 px-1 rounded">supabase/schema.sql</code> in Supabase SQL Editor once.
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCloudModal(false)}
                  className="px-3 py-2 text-xs font-semibold text-stone-600 hover:text-stone-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#1B365D] hover:bg-[#132238] text-white text-xs font-semibold rounded-lg flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  Save Database Settings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
