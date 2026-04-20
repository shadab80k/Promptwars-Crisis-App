import { useState } from 'react';
import { classifyEmergency } from '../../services/gemini.js';

const EMERGENCY_TYPES = [
  { value: '', label: '— Select Emergency Type —', icon: '' },
  { value: 'fire', label: '🔥 Fire', icon: '🔥' },
  { value: 'medical', label: '🚑 Medical Emergency', icon: '🚑' },
  { value: 'flood', label: '🌊 Flood', icon: '🌊' },
  { value: 'earthquake', label: '🏚️ Earthquake', icon: '🏚️' },
  { value: 'accident', label: '🚗 Road Accident', icon: '🚗' },
  { value: 'violence', label: '⚠️ Violence / Security', icon: '⚠️' },
  { value: 'other', label: '📋 Other', icon: '📋' },
];

const SEVERITY_LEVELS = [
  { value: 'low', label: 'Low', color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' },
  { value: 'medium', label: 'Medium', color: 'text-amber-400 border-amber-500/40 bg-amber-500/10' },
  { value: 'high', label: 'High', color: 'text-red-400 border-red-500/40 bg-red-500/10' },
];

/**
 * EmergencyForm — Report a new emergency incident.
 * Includes: type selector, severity, description, geolocation, and Gemini AI classification.
 */
function EmergencyForm({ user }) {
  const [formData, setFormData] = useState({
    type: '',
    severity: 'medium',
    description: '',
    location: null,
  });
  const [locationStatus, setLocationStatus] = useState('idle'); // idle | loading | success | error
  const [locationText, setLocationText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('error');
      setLocationText('Geolocation not supported by your browser.');
      return;
    }
    setLocationStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        setFormData((prev) => ({ ...prev, location: { latitude, longitude, accuracy } }));
        setLocationText(`📍 ${latitude.toFixed(5)}, ${longitude.toFixed(5)} (±${Math.round(accuracy)}m)`);
        setLocationStatus('success');
      },
      (err) => {
        setLocationStatus('error');
        setLocationText(`Location error: ${err.message}`);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.type || !formData.description.trim()) return;

    setSubmitting(true);
    try {
      // --- Gemini AI classification (placeholder) ---
      const classification = await classifyEmergency(formData.description);
      setAiResult(classification);

      // Simulate API submit delay
      await new Promise((r) => setTimeout(r, 800));
      setSubmitted(true);
    } catch (err) {
      console.error('Submission error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({ type: '', severity: 'medium', description: '', location: null });
    setLocationStatus('idle');
    setLocationText('');
    setSubmitted(false);
    setAiResult(null);
  };

  if (submitted) {
    return (
      <div className="page-content px-4 pt-6 flex flex-col items-center justify-center min-h-[80vh] gap-6 animate-fade-in">
        <div className="text-6xl">✅</div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white">Report Submitted!</h2>
          <p className="text-slate-400 mt-2 text-sm">Emergency services have been notified.</p>
        </div>

        {aiResult && (
          <div className="glass-card w-full max-w-sm p-4">
            <p className="text-xs text-teal-400 font-semibold mb-2 flex items-center gap-1">
              <span>🤖</span> Gemini AI Classification
            </p>
            <p className="text-slate-300 text-sm">
              <strong>Category:</strong> {aiResult.category}
            </p>
            <p className="text-slate-300 text-sm">
              <strong>Confidence:</strong> {(aiResult.confidence * 100).toFixed(0)}%
            </p>
            <p className="text-slate-400 text-xs mt-2 italic">{aiResult.note}</p>
          </div>
        )}

        <button id="report-another-btn" onClick={handleReset} className="btn-primary max-w-sm">
          Report Another Emergency
        </button>
      </div>
    );
  }

  return (
    <div className="page-content px-4 pt-6 pb-24 animate-slide-up">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          🚨 Report Emergency
        </h1>
        <p className="text-slate-400 text-sm mt-1">Fill in details to alert response teams immediately.</p>
      </div>

      <form id="emergency-form" onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Emergency Type */}
        <div className="flex flex-col gap-2">
          <label htmlFor="emergency-type" className="text-sm font-medium text-slate-300">
            Emergency Type <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <select
              id="emergency-type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
              className="select-field pr-10"
            >
              {EMERGENCY_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">▾</span>
          </div>
        </div>

        {/* Severity Level */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-300">Severity Level</label>
          <div className="flex gap-3">
            {SEVERITY_LEVELS.map((s) => (
              <button
                key={s.value}
                type="button"
                id={`severity-${s.value}`}
                onClick={() => setFormData((prev) => ({ ...prev, severity: s.value }))}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition-all duration-150
                  ${formData.severity === s.value ? s.color : 'text-slate-500 border-slate-700 bg-transparent'}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <label htmlFor="emergency-description" className="text-sm font-medium text-slate-300">
            Description <span className="text-red-400">*</span>
          </label>
          <textarea
            id="emergency-description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={4}
            placeholder="Describe the emergency in detail — what happened, how many people involved, any injuries…"
            className="input-field resize-none leading-relaxed"
          />
          <p className="text-xs text-slate-500 text-right">{formData.description.length}/500</p>
        </div>

        {/* Location Button */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-300">Location</label>
          <button
            id="get-location-btn"
            type="button"
            onClick={handleGetLocation}
            disabled={locationStatus === 'loading'}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-medium text-sm
              transition-all duration-200 active:scale-95
              ${locationStatus === 'success'
                ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400'
                : locationStatus === 'error'
                ? 'border-red-500/50 bg-red-500/10 text-red-400'
                : 'border-teal-700/50 bg-teal-900/20 text-teal-400 hover:bg-teal-900/40'
              }`}
          >
            {locationStatus === 'loading' ? (
              <>
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Getting Location…
              </>
            ) : locationStatus === 'success' ? (
              <>{locationText}</>
            ) : (
              <>📍 Get Current Location</>
            )}
          </button>
          {locationStatus === 'error' && (
            <p className="text-xs text-red-400">{locationText}</p>
          )}
        </div>

        {/* Submit */}
        <button
          id="submit-emergency-btn"
          type="submit"
          disabled={submitting || !formData.type || !formData.description.trim()}
          className={`btn-danger mt-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100`}
        >
          {submitting ? (
            <>
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Submitting…
            </>
          ) : (
            <>🚨 Submit Emergency Report</>
          )}
        </button>
      </form>
    </div>
  );
}

export default EmergencyForm;
