# FixHalt Partner Hub — Setup & Deployment Guide

This folder contains the complete, self-hosted **FixHalt Partner Hub** web app (Hyderabad Vendor Outreach CRM + Admin-Approved Team & Dealer Login + Isolated Onboarding Dealer Portal).

## Folder Contents

| File | Purpose |
| --- | --- |
| `index.html` | The full web application (Sign In gate, Admin Approvals & Access hub, Dealer Onboarding Portal, Overview Dashboard, Master Tracker with CSV import/export, and English/Tenglish Outreach Scripts). |
| `firebase-config.js` | **Edit this file** with your own Firebase Web App config keys. |
| `firestore.rules` | Firestore Security Rules to paste into Firebase Console -> Rules. |
| `netlify.toml` / `_redirects` | Clean deployment settings for Netlify and Cloudflare Pages. |
| `README.md` | This step-by-step guide. |

---

## Step-by-Step Setup (Free — About 5 Minutes)

### Step 1: Create a Free Firebase Project
1. Open [Firebase Console](https://console.firebase.google.com/) and sign in with your Google account.
2. Click **Create a project** (or **Add project**), name it e.g. `fixhalt-partner-hub`, and finish setup on the free **Spark plan** (no credit card needed).
3. On the project overview page, click the **Web icon (`</>`)** to register a Web App (name it `FixHalt Web`).
4. Copy the `firebaseConfig` values shown on screen.

### Step 2: Paste Your Keys Into `firebase-config.js`
1. Open `firebase-config.js` in Notepad, TextEdit, or VS Code.
2. Replace every `PASTE_YOUR_...` placeholder with the matching value from Firebase Console.
3. Keep `appId: "fixhalt-partner-hub"` unchanged (or pick one custom slug and keep it identical for everyone).
4. Save the file.

### Step 3: Turn On Firestore Database & Rules
1. In Firebase Console, open **Build -> Firestore Database -> Create database**.
2. Choose a nearby region (such as `asia-south1` Mumbai) and create it in **Production mode**.
3. Open the **Rules** tab, replace all existing text with the contents of `firestore.rules`, and click **Publish**.

### Step 4: Enable Anonymous Sign-In
1. Open **Build -> Authentication -> Get started**.
2. Go to the **Sign-in method** tab.
3. Click **Anonymous**, toggle **Enable**, and click **Save**.

### Step 5: Upload the Entire Folder to a Free Host
> **Important:** Do NOT just double-click `index.html` from your Downloads folder (`file://`). Firebase requires a real `https://` website address so sign-in and sharing work properly.

- **Option A — Netlify Drop (Easiest):**
  1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) (sign in free).
  2. Drag and drop the **entire `fixhalt-partner-hub` folder** onto the page.
  3. Copy your live link (e.g., `https://your-site-name.netlify.app`).
- **Option B — Cloudflare Pages (Great for higher traffic):**
  1. Go to Cloudflare Dashboard -> **Workers & Pages -> Create -> Pages -> Upload assets**.
  2. Upload the **entire `fixhalt-partner-hub` folder** and deploy.

### Step 6: Authorize Your Live Domain in Firebase
1. In Firebase Console, go to **Build -> Authentication -> Settings -> Authorized domains**.
2. Click **Add domain** and enter your live host domain (for example, `your-site-name.netlify.app` — without `https://` or trailing slash).
3. Save.

### Step 7: Create Your Master Admin Account (One Time Only)
1. Open your live `https://...` URL in a browser.
2. Wait 1–2 seconds for the green **DB Connected** badge to appear at the bottom of the Sign In card.
3. Click the **"First time here? Create Master Admin Account"** link below the Sign In form.
4. Set your Admin name, email, and password.
5. Once created, that link **permanently disappears** for everyone else. Every shared link you send to teammates or dealers will open directly on **Sign In**.

---

## How Team & Dealer Approvals Work

1. **Master Admin** signs in and opens **Approvals & Access** to:
   - Approve or reject pending **Onboarding Dealers** and **Team Members**.
   - Directly add/pre-approve a Dealer (with auto-generated password + WhatsApp welcome message).
   - Toggle dealer permissions (**Can Edit Profile**, **Live Listed**).
   - Reset passwords, revoke/re-approve accounts, reply to **Dealer Messages**, and view the **Audit Log**.
2. **Onboarding Dealers** request access via **Request Access -> Onboarding Dealer**, wait on a live screen that auto-unlocks the moment Admin clicks **Approve**, and enter their isolated **Dealer Onboarding Portal** (6 Months Free / Rs.15/day / 0% Commission card, checklist, editable shop profile, and Message Admin box).
3. **Outreach Team Members** use the **Overview Dashboard**, **Master Tracker** (with Click-to-Call, WhatsApp, CSV Import/Export, and **Nominate** for dealers), and **Outreach Scripts** (English / Tenglish).

---

## Troubleshooting

| Error / Message | Cause & Fix |
| --- | --- |
| `missing-firebase-config` | `firebase-config.js` still has `PASTE_YOUR_...` placeholders (or wasn't uploaded in the same folder as `index.html`). Edit it and re-upload the entire folder. |
| `Opened locally (file://)` | Upload the folder to Netlify/Cloudflare Pages instead of double-clicking `index.html` from Downloads. |
| `auth/operation-not-allowed` | Anonymous Sign-In isn't turned on. Enable **Authentication -> Sign-in method -> Anonymous** in Firebase Console. |
| `auth/unauthorized-domain` | Add your hosted domain (e.g. `my-site.netlify.app`) under **Authentication -> Settings -> Authorized domains**. |
| `permission-denied` | Paste the contents of `firestore.rules` into **Firestore Database -> Rules** and click **Publish**, and verify Anonymous Sign-In is enabled. |
| Master Setup link missing | Either an Admin account already exists in Firestore (just Sign In), or the DB isn't connected yet (check the status bar / Click **Copy Diagnostics**). |

---

## Important Security Note

This static folder uses Anonymous Firebase Auth for the database connection paired with app-level salted SHA-256 credentials stored in Firestore so that Admin approvals, dealer nominations, and password resets work directly on free static hosting with zero backend server. That makes it convenient for **internal/pilot onboarding**, but if you later open this portal to the general public at scale, migrate authentication to **native Firebase Email/Password Auth** with UID-based Firestore rules and a small backend/Cloud Function for admin actions.
