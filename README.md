# 🚨 Promptwars Crisis App

A mobile-first emergency reporting and real-time alert management platform built for the **Promptwars** hackathon. Powered by React + Vite, Google Firebase Authentication, Gemini AI text classification, and cloud-deployed via Docker + Google Cloud Build.

---

## ✨ Features

| Feature | Status | Notes |
|---|---|---|
| Google Sign-In | 🟡 Placeholder | Firebase stub — configure `.env` to activate |
| Emergency Report Form | ✅ Active | Type, severity, description, geolocation |
| Live Alerts Dashboard | ✅ Active | Dummy data with filters and expandable cards |
| Gemini AI Classification | 🟡 Placeholder | Keyword mock — add `VITE_GEMINI_API_KEY` |
| Google Maps | 🟡 Placeholder | Add `VITE_GOOGLE_MAPS_API_KEY` to activate |
| Docker + Cloud Build | ✅ Ready | Multi-stage build, nginx SPA serving |

---

## 📱 Tech Stack

- **Frontend**: React 18 + Vite 5
- **Styling**: Tailwind CSS 3 (mobile-first, glassmorphism design)
- **Routing**: React Router v6
- **Auth**: Firebase Authentication (Google Sign-In)
- **AI**: Google Gemini 1.5 Flash (text classification)
- **Maps**: Google Maps JavaScript API
- **Deployment**: Docker + Google Cloud Build + Cloud Run

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### 1. Clone & Install

```bash
git clone https://github.com/your-org/promptwars-crisis-app.git
cd promptwars-crisis-app
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your actual API keys
```

### 3. Run Development Server

```bash
npm run dev
# Open http://localhost:5173
```

### 4. Build for Production

```bash
npm run build
npm run preview
```

---

## 🔑 Environment Variables

See [`.env.example`](.env.example) for all required variables.

| Variable | Description |
|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase project API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_GEMINI_API_KEY` | Google Gemini API key |
| `VITE_GOOGLE_MAPS_API_KEY` | Google Maps API key |

> ⚠️ **Security**: Never expose `VITE_GEMINI_API_KEY` in production frontend. Use a Cloud Function proxy.

---

## 🐳 Docker

### Build & Run Locally

```bash
docker build -t crisis-alert .
docker run -p 8080:8080 crisis-alert
# Open http://localhost:8080
```

### Deploy via Google Cloud Build

```bash
gcloud builds submit --config cloudbuild.yaml \
  --substitutions=_IMAGE_NAME=gcr.io/YOUR_PROJECT/crisis-alert
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   └── GoogleSignIn.jsx     # Firebase Google Auth
│   ├── Dashboard/
│   │   └── AlertsDashboard.jsx  # Live alerts with dummy data
│   ├── Emergency/
│   │   └── EmergencyForm.jsx    # Emergency report form
│   ├── Map/
│   │   └── GoogleMapPlaceholder.jsx
│   └── Layout/
│       ├── Navbar.jsx
│       └── BottomNav.jsx
├── services/
│   ├── firebase.js              # Auth service (stub + real)
│   └── gemini.js                # AI classification (stub + real)
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🤖 Gemini AI Integration

The `classifyEmergency(text)` function in `src/services/gemini.js` currently uses a keyword-based mock. To enable real Gemini:

1. Get an API key from [Google AI Studio](https://aistudio.google.com/)
2. Set `VITE_GEMINI_API_KEY` in `.env`
3. Install the SDK: `npm install @google/generative-ai`
4. Uncomment the real implementation in `src/services/gemini.js`

---

## 🗺️ Google Maps Integration

1. Enable **Maps JavaScript API** in [Google Cloud Console](https://console.cloud.google.com)
2. Set `VITE_GOOGLE_MAPS_API_KEY` in `.env`
3. Install: `npm install @vis.gl/react-google-maps`
4. Replace `GoogleMapPlaceholder.jsx` with the real `APIProvider` + `Map` components

---

## 📜 License

MIT — built for Promptwars Hackathon 2025.
