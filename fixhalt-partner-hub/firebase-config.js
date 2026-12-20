// FixHalt Partner Hub — Firebase Configuration
// =========================================================================
// Replace the PASTE_... values below with your own Firebase Web App config.
// How to get these values:
//   1. Go to https://console.firebase.google.com/
//   2. Create a free project (Spark plan — no credit card required).
//   3. Click the Web icon (</>) to register a Web App.
//   4. Copy the apiKey, authDomain, projectId, storageBucket,
//      messagingSenderId, and appId into the object below.
//   5. Save this file, then upload the ENTIRE folder to Netlify or
//      Cloudflare Pages (do NOT open index.html directly from Downloads).
// =========================================================================

window.FIXHALT_CONFIG = {
  // Workspace ID used in Firestore path: /artifacts/{appId}/public/data/...
  // Keep this the same for your team and all onboarding dealers.
  appId: "fixhalt-partner-hub",

  // Paste your Firebase Web App config below:
  firebaseConfig: {
    apiKey: "PASTE_YOUR_API_KEY_HERE",
    authDomain: "PASTE_YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "PASTE_YOUR_PROJECT_ID",
    storageBucket: "PASTE_YOUR_PROJECT_ID.firebasestorage.app",
    messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID",
    appId: "PASTE_YOUR_APP_ID"
  }
};
