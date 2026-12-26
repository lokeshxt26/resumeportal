# Resumify — Executive Resume Atelier & Vault
> **క్లాసిక్ ఎగ్జిక్యూటివ్ రెస్యూమ్ అటెలియర్ & క్రాస్-డివైస్ PDF వాల్ట్**

A classic, refined full-stack Resume Builder & PDF Archive built with **React 19, Vite, Tailwind CSS, Express.js, SQLite, and Supabase Cloud Database support**.

---

## ✨ Key Features

1. **Classic Executive Editorial Interface**:
   - Warm ivory canvas (`#F7F5F0`), deep navy headers (`#132238`), burnished brass accents (`#B5943C`), and `Playfair Display` + `Inter` typography.
2. **Cross-Device Login & Persistence (Mobile + Laptop)**:
   - **Built-in Durable SQLite Server (`server/db.js`)**: Stores user accounts (`users`), resumes (`resumes`), and generated PDFs (`saved_pdfs`) in a durable location (`~/.resumify-data/resumify.db`) so accounts persist even if the project folder is updated.
   - **Mobile Access on Wi-Fi**: Running `npm run dev` exposes your LAN URL (displayed right on the login screen & account menu) so any mobile phone on the same Wi-Fi logs into the exact same database.
   - **Global Cloud Database (Supabase)**: Add `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` in `.env` (or via the **Cloud Setup** modal on the login page) and run `supabase/schema.sql` once to sync accounts, resumes, and PDFs globally across any mobile or laptop anywhere in the world!
   - **Deploy Anywhere (`render.yaml`)**: Deploy directly to Render / Railway as a single full-stack Node service.
3. **Mandatory Account Gate & Stored PDF Vault**:
   - Users must sign in or create an account before accessing the studio.
   - Every downloaded PDF is saved both to your device and archived in your account's **PDF Vault**.
4. **7 Executive & Technical Resume Templates**:
   - Corporate Executive, Luxe Gradient Pro, Executive Midnight, Modern Tech / Dev, Creative 2-Column, Minimalist Elite, and Compact 1-Pager.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

- **Laptop**: `http://localhost:5173`
- **Mobile (same Wi-Fi)**: Use the `Mobile Wi-Fi URL` shown on the login screen (e.g. `http://192.168.x.x:5173`).
- **Global Cloud Sync**: Copy `.env.example` or enter your Supabase URL & Anon Key in **Cloud Setup**.
