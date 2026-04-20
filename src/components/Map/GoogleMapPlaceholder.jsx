/**
 * GoogleMapPlaceholder — Placeholder for Google Maps integration.
 *
 * To integrate real Google Maps:
 * 1. Enable Maps JavaScript API in Google Cloud Console.
 * 2. Add VITE_GOOGLE_MAPS_API_KEY to your .env file.
 * 3. Replace this component with @vis.gl/react-google-maps or the Maps Embed API iframe.
 */
function GoogleMapPlaceholder() {
  return (
    <div className="page-content px-4 pt-6 animate-fade-in">
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-white">🗺️ Crisis Map</h1>
        <p className="text-slate-400 text-sm mt-1">Real-time geographic view of active incidents</p>
      </div>

      {/* Map Placeholder Area */}
      <div
        id="google-map-container"
        className="relative glass-card overflow-hidden rounded-2xl border border-slate-700/50"
        style={{ height: '55vh' }}
      >
        {/* Fake map grid background */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(#0d9488 1px, transparent 1px), linear-gradient(90deg, #0d9488 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 to-teal-950/60" />

        {/* Fake incident pins */}
        {[
          { top: '20%', left: '30%', icon: '🔥', severity: 'critical' },
          { top: '40%', left: '60%', icon: '🚑', severity: 'critical' },
          { top: '65%', left: '20%', icon: '🌊', severity: 'warning' },
          { top: '30%', left: '75%', icon: '🚗', severity: 'resolved' },
        ].map((pin, i) => (
          <div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group"
            style={{ top: pin.top, left: pin.left }}
          >
            <div className={`text-2xl drop-shadow-lg group-hover:scale-125 transition-transform duration-150`}>
              {pin.icon}
            </div>
            <div
              className={`w-2 h-2 rounded-full mt-0.5 ${
                pin.severity === 'critical' ? 'bg-red-500 animate-pulse' :
                pin.severity === 'warning' ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
            />
          </div>
        ))}

        {/* Center placeholder message */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <div className="glass-card px-5 py-4 text-center border border-teal-700/30">
            <p className="text-4xl mb-2">🗺️</p>
            <p className="text-white font-semibold text-sm">Google Maps Integration</p>
            <p className="text-slate-400 text-xs mt-1 max-w-[200px] leading-relaxed">
              Add <code className="text-teal-400">VITE_GOOGLE_MAPS_API_KEY</code> to enable live map
            </p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 glass-card p-4">
        <p className="text-xs font-semibold text-slate-400 mb-3 uppercase tracking-widest">Legend</p>
        <div className="grid grid-cols-2 gap-y-2">
          {[
            { icon: '🔥', label: 'Fire', color: 'bg-red-500' },
            { icon: '🚑', label: 'Medical', color: 'bg-red-500' },
            { icon: '🌊', label: 'Flood', color: 'bg-amber-500' },
            { icon: '🚗', label: 'Accident', color: 'bg-emerald-500' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="text-lg">{item.icon}</span>
              <span className={`w-2 h-2 rounded-full ${item.color}`} />
              <span className="text-xs text-slate-400">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Integration guide */}
      <div className="mt-3 bg-teal-900/20 border border-teal-700/30 rounded-xl p-4">
        <p className="text-xs text-teal-400 font-semibold mb-2">🔧 Integration Steps</p>
        <ol className="text-xs text-slate-400 list-decimal list-inside space-y-1">
          <li>Enable Maps JavaScript API in Google Cloud Console</li>
          <li>Set <code className="text-teal-400">VITE_GOOGLE_MAPS_API_KEY</code> in <code>.env</code></li>
          <li>Install <code className="text-teal-400">@vis.gl/react-google-maps</code></li>
          <li>Replace this component with the <code>APIProvider</code> + <code>Map</code> components</li>
        </ol>
      </div>
    </div>
  );
}

export default GoogleMapPlaceholder;
