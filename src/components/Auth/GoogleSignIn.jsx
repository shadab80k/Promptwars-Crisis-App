import { useState } from 'react';
import { signInWithGoogle } from '../../services/firebase.js';

/**
 * GoogleSignIn — Firebase Google Auth placeholder.
 * In production, replace the signInWithGoogle stub in services/firebase.js
 * with real Firebase Auth logic and update VITE_FIREBASE_* env vars.
 */
function GoogleSignIn({ onSignIn }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const user = await signInWithGoogle();
      onSignIn(user);
    } catch (err) {
      setError(err.message || 'Sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex flex-col items-center justify-center px-6 py-12">
      {/* Background decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center gap-8 animate-fade-in">
        {/* Logo / Branding */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-2xl shadow-teal-900/50">
            <span className="text-4xl">🚨</span>
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Crisis<span className="text-teal-400">Alert</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">Promptwars Emergency Platform</p>
          </div>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {['🤖 AI-Powered', '📍 Live Location', '⚡ Real-time Alerts'].map((feat) => (
            <span
              key={feat}
              className="text-xs text-teal-300 bg-teal-900/40 border border-teal-700/50 px-3 py-1 rounded-full"
            >
              {feat}
            </span>
          ))}
        </div>

        {/* Sign-in card */}
        <div className="glass-card w-full p-6 flex flex-col gap-4">
          <div className="text-center mb-2">
            <h2 className="text-lg font-semibold text-white">Welcome Back</h2>
            <p className="text-slate-400 text-sm">Sign in to access the emergency dashboard</p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          {/* Google Sign-In Button */}
          <button
            id="google-signin-btn"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-3 px-6 rounded-xl
                       bg-white hover:bg-gray-50 active:scale-95 disabled:opacity-60
                       text-gray-700 font-semibold text-sm
                       transition-all duration-200 shadow-lg shadow-black/20"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            )}
            {loading ? 'Signing in…' : 'Continue with Google'}
          </button>

          <p className="text-xs text-slate-500 text-center">
            By signing in, you agree to our terms of service and privacy policy.
          </p>
        </div>

        <p className="text-xs text-slate-600 text-center max-w-xs">
          🔒 Secured by Firebase Authentication · AI by Google Gemini
        </p>
      </div>
    </div>
  );
}

export default GoogleSignIn;
