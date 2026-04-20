import { useState, useEffect } from 'react';

// ── Dummy alert data ──────────────────────────────────────────────────────────
const DUMMY_ALERTS = [
  {
    id: 'a1',
    type: 'fire',
    icon: '🔥',
    title: 'Structural Fire',
    location: 'MG Road, Sector 14',
    time: '2 min ago',
    severity: 'critical',
    description: 'Three-storey building engulfed in flames. Fire brigade en route.',
    responders: 4,
    status: 'Active',
  },
  {
    id: 'a2',
    type: 'medical',
    icon: '🚑',
    title: 'Mass Casualty Incident',
    location: 'Highway NH-48, KM 62',
    time: '7 min ago',
    severity: 'critical',
    description: 'Multi-vehicle pile-up. At least 12 injured reported.',
    responders: 6,
    status: 'Active',
  },
  {
    id: 'a3',
    type: 'flood',
    icon: '🌊',
    title: 'Flash Flood Warning',
    location: 'Low-lying areas, Riverbank Colony',
    time: '15 min ago',
    severity: 'warning',
    description: 'River level rising rapidly. Evacuation advisory issued.',
    responders: 2,
    status: 'Monitoring',
  },
  {
    id: 'a4',
    type: 'earthquake',
    icon: '🏚️',
    title: 'Earthquake — M 4.3',
    location: 'Northern District',
    time: '32 min ago',
    severity: 'warning',
    description: 'Moderate quake felt across the district. Structural surveys ongoing.',
    responders: 3,
    status: 'Monitoring',
  },
  {
    id: 'a5',
    type: 'accident',
    icon: '🚗',
    title: 'Road Accident Cleared',
    location: 'Ring Road Overpass',
    time: '1 hr ago',
    severity: 'resolved',
    description: 'Minor collision. All victims transported. Road cleared.',
    responders: 2,
    status: 'Resolved',
  },
  {
    id: 'a6',
    type: 'other',
    icon: '⚡',
    title: 'Power Grid Failure',
    location: 'Industrial Zone B',
    time: '2 hr ago',
    severity: 'info',
    description: 'Widespread outage affecting 3 sub-stations. Utility crews deployed.',
    responders: 5,
    status: 'Resolved',
  },
];

const SEVERITY_CONFIG = {
  critical: {
    badge: 'badge-critical',
    border: 'border-red-500/30',
    glow: 'shadow-red-900/30',
    dot: 'bg-red-500',
  },
  warning: {
    badge: 'badge-warning',
    border: 'border-amber-500/30',
    glow: 'shadow-amber-900/20',
    dot: 'bg-amber-500',
  },
  resolved: {
    badge: 'badge-resolved',
    border: 'border-emerald-500/30',
    glow: 'shadow-emerald-900/20',
    dot: 'bg-emerald-500',
  },
  info: {
    badge: 'badge-info',
    border: 'border-blue-500/30',
    glow: 'shadow-blue-900/20',
    dot: 'bg-blue-500',
  },
};

const FILTER_TABS = ['All', 'Critical', 'Warning', 'Resolved'];

/**
 * AlertsDashboard — Live emergency alerts feed using dummy data.
 * Replace DUMMY_ALERTS with a real-time Firestore/API subscription in production.
 */
function AlertsDashboard({ user }) {
  const [alerts] = useState(DUMMY_ALERTS);
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Simulate a heartbeat refresh indicator
  useEffect(() => {
    const timer = setInterval(() => setLastUpdated(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const filtered = alerts.filter((a) => {
    if (activeFilter === 'All') return true;
    return a.severity.toLowerCase() === activeFilter.toLowerCase();
  });

  const criticalCount = alerts.filter((a) => a.severity === 'critical').length;

  return (
    <div className="page-content px-4 pt-6 animate-fade-in">
      {/* Header Section */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-2xl font-bold text-white">Live Alerts</h1>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
            </span>
            <span className="text-xs text-slate-400">LIVE</span>
          </div>
        </div>
        <p className="text-slate-500 text-xs">
          Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'Total', value: alerts.length, color: 'text-white' },
          { label: 'Critical', value: criticalCount, color: 'text-red-400' },
          { label: 'Resolved', value: alerts.filter(a => a.severity === 'resolved').length, color: 'text-emerald-400' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-3 text-center">
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-hide">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab}
            id={`filter-tab-${tab.toLowerCase()}`}
            onClick={() => setActiveFilter(tab)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150
              ${activeFilter === tab
                ? 'bg-teal-600 text-white shadow-sm shadow-teal-900/60'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="flex flex-col gap-3">
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-sm">No alerts in this category</p>
          </div>
        )}

        {filtered.map((alert) => {
          const cfg = SEVERITY_CONFIG[alert.severity];
          const isExpanded = expandedId === alert.id;
          return (
            <div
              key={alert.id}
              id={`alert-card-${alert.id}`}
              className={`glass-card border ${cfg.border} shadow-lg ${cfg.glow}
                cursor-pointer transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]`}
              onClick={() => setExpandedId(isExpanded ? null : alert.id)}
            >
              <div className="p-4">
                <div className="flex items-start gap-3">
                  {/* Icon with severity dot */}
                  <div className="relative flex-shrink-0">
                    <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center text-2xl">
                      {alert.icon}
                    </div>
                    <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${cfg.dot} border-2 border-crisis-bg`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-semibold text-white truncate">{alert.title}</h3>
                      <span className={cfg.badge}>{alert.status}</span>
                    </div>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mb-1">
                      <span>📍</span> {alert.location}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span>🕐 {alert.time}</span>
                      <span>👥 {alert.responders} responders</span>
                    </div>
                  </div>

                  {/* Chevron */}
                  <span className={`text-slate-500 text-sm transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
                    ▾
                  </span>
                </div>

                {/* Expandable description */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-slate-700/50 animate-fade-in">
                    <p className="text-sm text-slate-300 leading-relaxed">{alert.description}</p>
                    <div className="flex gap-2 mt-3">
                      <button
                        id={`respond-btn-${alert.id}`}
                        className="flex-1 py-2 text-xs font-semibold text-teal-400 border border-teal-700/50 rounded-lg hover:bg-teal-900/30 transition-colors"
                      >
                        🙋 Volunteer to Respond
                      </button>
                      <button
                        id={`share-btn-${alert.id}`}
                        className="flex-1 py-2 text-xs font-semibold text-slate-300 border border-slate-700 rounded-lg hover:bg-slate-700/50 transition-colors"
                      >
                        📤 Share Alert
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AlertsDashboard;
