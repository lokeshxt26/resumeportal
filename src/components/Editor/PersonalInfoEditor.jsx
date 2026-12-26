import React, { useRef } from "react";
import {
  User, Mail, Phone, MapPin, Globe,
  Upload, Trash2, Image as ImageIcon, Eye, EyeOff, Link2
} from "lucide-react";
import { LinkedinIcon, GithubIcon, InstagramIcon } from "../icons/SocialIcons";

export default function PersonalInfoEditor({ personalInfo, onChange }) {
  const fileInputRef = useRef(null);

  const updateField = (field, value) => {
    onChange({
      ...personalInfo,
      [field]: value
    });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("File size is too large. Please select an image under 5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      onChange({
        ...personalInfo,
        photoUrl: event.target?.result,
        showPhoto: true
      });
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    onChange({
      ...personalInfo,
      photoUrl: "",
      showPhoto: false
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile Photo Upload */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <ImageIcon className="w-4 h-4 text-blue-600" />
            Profile Photo
          </span>
          <span className="text-xs text-slate-500">Optional</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          {personalInfo.photoUrl ? (
            <div className="relative shrink-0">
              <img
                src={personalInfo.photoUrl}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border-2 border-blue-600 shadow-xs"
              />
              <button
                type="button"
                onClick={removePhoto}
                className="absolute -top-1 -right-1 bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-full shadow-sm transition"
                title="Remove photo"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <div className="w-20 h-20 rounded-full bg-slate-200/80 border border-dashed border-slate-300 flex items-center justify-center text-slate-400 shrink-0">
              <User className="w-8 h-8" />
            </div>
          )}

          <div className="flex-1 space-y-2 text-center sm:text-left">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
              id="photo-upload"
            />
            <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-start">
              <label
                htmlFor="photo-upload"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer transition"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload Photo
              </label>

              {personalInfo.photoUrl && (
                <button
                  type="button"
                  onClick={() => updateField("showPhoto", !personalInfo.showPhoto)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition ${
                    personalInfo.showPhoto
                      ? "bg-white border-slate-300 text-slate-700"
                      : "bg-amber-50 border-amber-300 text-amber-800"
                  }`}
                >
                  {personalInfo.showPhoto ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  {personalInfo.showPhoto ? "Visible on Resume" : "Hidden on Resume"}
                </button>
              )}
            </div>
            <p className="text-xs text-slate-500">PNG or JPG up to 5 MB.</p>
          </div>
        </div>
      </div>

      {/* Basic Contact Information */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Full Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={personalInfo.fullName || ""}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder="Enter your full name"
              className="w-full pl-9 pr-3 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Professional Title *
          </label>
          <input
            type="text"
            value={personalInfo.jobTitle || ""}
            onChange={(e) => updateField("jobTitle", e.target.value)}
            placeholder="e.g. Software Engineer"
            className="w-full px-3 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="email"
              value={personalInfo.email || ""}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="you@domain.com"
              className="w-full pl-9 pr-3 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="tel"
              value={personalInfo.phone || ""}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="+1 000 000 0000"
              className="w-full pl-9 pr-3 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Location
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={personalInfo.location || ""}
              onChange={(e) => updateField("location", e.target.value)}
              placeholder="City, Country"
              className="w-full pl-9 pr-3 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Website / Portfolio
          </label>
          <div className="relative">
            <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={personalInfo.website || ""}
              onChange={(e) => updateField("website", e.target.value)}
              placeholder="https://yourwebsite.com"
              className="w-full pl-9 pr-3 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
            />
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Link2 className="w-3.5 h-3.5 text-blue-600" />
            Social & Developer Links
          </h3>
          <span className="text-xs text-slate-500">Clickable in exported PDF</span>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <LinkedinIcon className="w-4 h-4 text-blue-600" />
            LinkedIn Profile
          </label>
          <input
            type="text"
            value={personalInfo.linkedin || ""}
            onChange={(e) => updateField("linkedin", e.target.value)}
            placeholder="linkedin.com/in/username or username"
            className="w-full px-3 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <GithubIcon className="w-4 h-4 text-slate-900" />
            GitHub Profile
          </label>
          <input
            type="text"
            value={personalInfo.github || ""}
            onChange={(e) => updateField("github", e.target.value)}
            placeholder="github.com/username or username"
            className="w-full px-3 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <InstagramIcon className="w-4 h-4 text-pink-600" />
            Instagram Profile
          </label>
          <input
            type="text"
            value={personalInfo.instagram || ""}
            onChange={(e) => updateField("instagram", e.target.value)}
            placeholder="instagram.com/username or username"
            className="w-full px-3 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
          />
        </div>
      </div>
    </div>
  );
}
