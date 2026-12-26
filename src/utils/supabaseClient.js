import { createClient } from "@supabase/supabase-js";
import { initialResumeData, emptyResumeData } from "../data/initialData";

const SUPABASE_CONFIG_KEY = "resumify_supabase_config";

export function getSupabaseConfig() {
  const envUrl = import.meta.env.VITE_SUPABASE_URL;
  const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (envUrl && envKey) {
    return { url: envUrl.trim(), anonKey: envKey.trim(), source: "env" };
  }

  try {
    const raw = localStorage.getItem(SUPABASE_CONFIG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.url && parsed?.anonKey) {
        return { url: parsed.url.trim(), anonKey: parsed.anonKey.trim(), source: "custom" };
      }
    }
  } catch {
    // ignore
  }
  return null;
}

export function saveSupabaseConfig(url, anonKey) {
  if (!url?.trim() || !anonKey?.trim()) {
    localStorage.removeItem(SUPABASE_CONFIG_KEY);
    cachedClient = null;
    return;
  }
  localStorage.setItem(
    SUPABASE_CONFIG_KEY,
    JSON.stringify({ url: url.trim(), anonKey: anonKey.trim() })
  );
  cachedClient = null;
}

let cachedClient = null;

export function getSupabaseClient() {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;
  if (!cachedClient) {
    cachedClient = createClient(cfg.url, cfg.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true
      }
    });
  }
  return cachedClient;
}

export function isSupabaseConfigured() {
  return !!getSupabaseConfig();
}

function makeStarterResumePayload(userId, name, email, useSample = true) {
  const baseData = JSON.parse(JSON.stringify(useSample ? initialResumeData : emptyResumeData));
  if (name) baseData.personalInfo.fullName = name;
  if (email) baseData.personalInfo.email = email;

  return {
    id: "resume-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    user_id: userId,
    title: `${name ? name.split(" ")[0] + "'s" : "My"} Executive Resume`,
    template_id: "corporate",
    theme_color: "#1b365d",
    font_family: "'Inter', sans-serif",
    font_size: 13,
    data_json: baseData,
    updated_at: new Date().toISOString()
  };
}

function mapResumeRow(row) {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    templateId: row.template_id,
    themeColor: row.theme_color,
    fontFamily: row.font_family,
    fontSize: row.font_size,
    data: row.data_json,
    lastModified: row.updated_at
  };
}

export const supabaseApi = {
  register: async ({ name, email, password }) => {
    const sb = getSupabaseClient();
    if (!sb) throw new Error("Cloud database not configured.");

    const { data, error } = await sb.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: { full_name: name.trim() }
      }
    });
    if (error) throw new Error(error.message);
    if (!data.user) throw new Error("Account created. Please check your email if verification is enabled.");

    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name.trim())}&background=1b365d&color=fff&bold=true`;

    await sb.from("profiles").upsert({
      id: data.user.id,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      avatar
    });

    // Seed starter resume if session is active immediately
    if (data.session) {
      const starter = makeStarterResumePayload(data.user.id, name.trim(), email.trim().toLowerCase(), true);
      await sb.from("resumes").insert(starter);
    }

    return {
      token: data.session?.access_token || `sb-${data.user.id}`,
      user: {
        id: data.user.id,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        avatar,
        createdAt: data.user.created_at
      }
    };
  },

  login: async ({ email, password }) => {
    const sb = getSupabaseClient();
    if (!sb) throw new Error("Cloud database not configured.");

    const { data, error } = await sb.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password
    });
    if (error) throw new Error(error.message);

    const { data: profile } = await sb
      .from("profiles")
      .select("*")
      .eq("id", data.user.id)
      .maybeSingle();

    const name = profile?.name || data.user.user_metadata?.full_name || data.user.email.split("@")[0];
    const avatar =
      profile?.avatar ||
      `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=1b365d&color=fff&bold=true`;

    // Ensure at least 1 resume exists for this user
    const { data: existingResumes } = await sb
      .from("resumes")
      .select("id")
      .eq("user_id", data.user.id)
      .limit(1);

    if (!existingResumes || existingResumes.length === 0) {
      const starter = makeStarterResumePayload(data.user.id, name, data.user.email, true);
      await sb.from("resumes").insert(starter);
    }

    return {
      token: data.session.access_token,
      user: {
        id: data.user.id,
        name,
        email: data.user.email,
        avatar,
        createdAt: data.user.created_at
      }
    };
  },

  getMe: async () => {
    const sb = getSupabaseClient();
    if (!sb) throw new Error("Cloud database not configured.");

    const { data: userRes, error } = await sb.auth.getUser();
    if (error || !userRes?.user) throw new Error("Session expired.");

    const u = userRes.user;
    const { data: profile } = await sb.from("profiles").select("*").eq("id", u.id).maybeSingle();
    const name = profile?.name || u.user_metadata?.full_name || u.email.split("@")[0];
    const avatar =
      profile?.avatar ||
      `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=1b365d&color=fff&bold=true`;

    return {
      user: {
        id: u.id,
        name,
        email: u.email,
        avatar,
        createdAt: u.created_at
      }
    };
  },

  logout: async () => {
    const sb = getSupabaseClient();
    if (sb) await sb.auth.signOut();
  },

  listResumes: async () => {
    const sb = getSupabaseClient();
    const { data, error } = await sb
      .from("resumes")
      .select("*")
      .order("updated_at", { ascending: false });
    if (error) throw new Error(error.message);
    return { resumes: (data || []).map(mapResumeRow) };
  },

  createResume: async ({ title, useSample, templateId, themeColor, fontFamily, fontSize, data: customData }) => {
    const sb = getSupabaseClient();
    const { data: userRes } = await sb.auth.getUser();
    const u = userRes.user;
    const starter = makeStarterResumePayload(
      u.id,
      u.user_metadata?.full_name || "",
      u.email || "",
      useSample
    );
    if (title) starter.title = title;
    if (templateId) starter.template_id = templateId;
    if (themeColor) starter.theme_color = themeColor;
    if (fontFamily) starter.font_family = fontFamily;
    if (fontSize) starter.font_size = fontSize;
    if (customData) starter.data_json = customData;

    const { data, error } = await sb.from("resumes").insert(starter).select().single();
    if (error) throw new Error(error.message);
    return { resume: mapResumeRow(data) };
  },

  updateResume: async (id, payload) => {
    const sb = getSupabaseClient();
    const updateObj = {
      updated_at: new Date().toISOString()
    };
    if (payload.title !== undefined) updateObj.title = payload.title;
    if (payload.templateId !== undefined) updateObj.template_id = payload.templateId;
    if (payload.themeColor !== undefined) updateObj.theme_color = payload.themeColor;
    if (payload.fontFamily !== undefined) updateObj.font_family = payload.fontFamily;
    if (payload.fontSize !== undefined) updateObj.font_size = payload.fontSize;
    if (payload.data !== undefined) updateObj.data_json = payload.data;

    const { data, error } = await sb
      .from("resumes")
      .update(updateObj)
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return { resume: mapResumeRow(data) };
  },

  duplicateResume: async (id) => {
    const sb = getSupabaseClient();
    const { data: existing, error: fetchErr } = await sb
      .from("resumes")
      .select("*")
      .eq("id", id)
      .single();
    if (fetchErr) throw new Error(fetchErr.message);

    const copy = {
      ...existing,
      id: "resume-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      title: `${existing.title} (Copy)`,
      updated_at: new Date().toISOString()
    };
    const { data, error } = await sb.from("resumes").insert(copy).select().single();
    if (error) throw new Error(error.message);
    return { resume: mapResumeRow(data) };
  },

  deleteResume: async (id) => {
    const sb = getSupabaseClient();
    const { error } = await sb.from("resumes").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return { success: true };
  },

  listPdfs: async () => {
    const sb = getSupabaseClient();
    const { data, error } = await sb
      .from("saved_pdfs")
      .select("id, resume_id, title, file_name, template_id, file_size, created_at")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return {
      pdfs: (data || []).map((r) => ({
        id: r.id,
        resumeId: r.resume_id,
        title: r.title,
        fileName: r.file_name,
        templateId: r.template_id,
        fileSize: r.file_size,
        createdAt: r.created_at
      }))
    };
  },

  savePdf: async ({ resumeId, title, fileName, templateId, pdfBase64 }) => {
    const sb = getSupabaseClient();
    const { data: userRes } = await sb.auth.getUser();
    const clean = pdfBase64.includes(",") ? pdfBase64.split(",")[1] : pdfBase64;
    const entry = {
      id: "pdf-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      user_id: userRes.user.id,
      resume_id: resumeId || null,
      title: title || "Generated Resume PDF",
      file_name: fileName,
      template_id: templateId || "corporate",
      file_size: Math.round((clean.length * 3) / 4),
      pdf_base64: clean,
      created_at: new Date().toISOString()
    };

    const { data, error } = await sb
      .from("saved_pdfs")
      .insert(entry)
      .select("id, resume_id, title, file_name, template_id, file_size, created_at")
      .single();
    if (error) throw new Error(error.message);
    return {
      pdf: {
        id: data.id,
        resumeId: data.resume_id,
        title: data.title,
        fileName: data.file_name,
        templateId: data.template_id,
        fileSize: data.file_size,
        createdAt: data.created_at
      }
    };
  },

  deletePdf: async (id) => {
    const sb = getSupabaseClient();
    const { error } = await sb.from("saved_pdfs").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return { success: true };
  },

  getPdfBlobUrl: async (id) => {
    const sb = getSupabaseClient();
    const { data, error } = await sb
      .from("saved_pdfs")
      .select("pdf_base64")
      .eq("id", id)
      .single();
    if (error || !data?.pdf_base64) return "";
    const byteChars = atob(data.pdf_base64);
    const bytes = new Uint8Array(byteChars.length);
    for (let i = 0; i < byteChars.length; i++) {
      bytes[i] = byteChars.charCodeAt(i);
    }
    return URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  }
};
