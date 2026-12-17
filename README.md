# Resumify - Full-Stack ATS Resume Portal & PDF Vault
> **ఫుల్-స్టాక్ రెస్యూమ్ బిల్డర్ & PDF వాల్ట్ వెబ్ అప్లికేషన్ (SQLite Database + Auth Gate + PDF Storage)**

A complete full-stack Resume Builder & Portfolio Portal built with **React 19, Vite, Tailwind CSS, Express.js, and SQLite (`sql.js`)**.

---

## ✨ Key Features / ముఖ్య ఫీచర్లు

1. **Mandatory Login Gate (లాగిన్ అయితేనే రెస్యూమ్ ఎడిట్ చేసే సదుపాయం)**:
   - Users must sign in or create an account before accessing the Resume Studio, Dashboard, or PDF Vault.
   - Passwords are securely hashed (`bcryptjs`) and stored in the SQLite database (`server/resumify.db`) with JWT authentication.
   - Includes a 1-click **Quick Demo Account Login** for instant testing.

2. **Persistent SQLite Database (`server/resumify.db`)**:
   - **Users Table**: Stores registered user credentials, names, emails, and avatars.
   - **Resumes Table**: Auto-saves every resume edit, template selection, theme color, font, and title in real time per user account.
   - **Stored PDFs Vault (`saved_pdfs` Table)**: Stores generated PDF binaries directly in SQLite so users can preview, re-download, or delete their past resume PDFs anytime.

3. **Direct Device PDF Download + Auto-Archive**:
   - Clicking **Download PDF** generates an A4 PDF directly to your device (`html2pdf.js`) **AND** uploads a copy to your personal **PDF Vault** in the database.

4. **7 Impressive Company-Standard Templates**:
   - 🌈 **Luxe Gradient Pro**: Gradient banner header with geometric shapes and modern cards.
   - 🌌 **Executive Midnight**: High-contrast dark slate header with gold/sapphire accents.
   - 🏢 **Corporate Executive**: FAANG & Fortune 500 ATS-compliant standard layout.
   - 💻 **Modern Tech / Developer**: Engineering design with skill badges and clickable repo/demo links.
   - 🎨 **Creative 2-Column**: Two-column split layout with profile photo sidebar.
   - 🖋️ **Minimalist Elite**: Clean editorial typography with generous whitespace.
   - 📄 **Compact 1-Pager**: High-density 1-page layout.

5. **Clickable Links & Profile Photo Upload**:
   - Live clickable **LinkedIn, GitHub, Instagram, Portfolio, and Project Demo** links.
   - Profile picture upload with visibility toggle.

---

## 🚀 How to Run the Full-Stack App

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Frontend + Backend Server Together
```bash
npm run dev
```
- **Frontend**: `http://localhost:5173`
- **Backend API + SQLite DB**: `http://localhost:5050`

### 3. Production Build & Start
```bash
npm run build
npm run start
```
