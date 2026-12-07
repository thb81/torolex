ToroLex — Offline-First Spanish Vocabulary & Session Management PWA
====================================================================

Quick Start (Local / Installable PWA):
1. Unzip this folder anywhere on your computer or web host.
2. Serve the folder over HTTP/HTTPS so the Service Worker and Web App Manifest activate:
   - Python:  python3 -m http.server 8080
   - Node.js: npx serve .
3. Open http://localhost:8080 in Chrome, Edge, or Safari.
4. Click the browser's Install icon (or Share -> Add to Home Screen on iOS/Android) to install ToroLex as a standalone offline app.

All data is stored persistently in local IndexedDB (ToroLexDB v1).
Use Import / Export -> Export Full Backup (.zip or .torolex) to back up or transfer your database between devices.
