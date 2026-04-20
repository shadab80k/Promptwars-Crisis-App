import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/dashboard', icon: '🏠', label: 'Dashboard', id: 'nav-dashboard' },
  { to: '/report',    icon: '🚨', label: 'Report',    id: 'nav-report'    },
  { to: '/map',       icon: '🗺️',  label: 'Map',       id: 'nav-map'       },
];

/**
 * BottomNav — Sticky mobile bottom navigation bar.
 * Uses React Router NavLink for active tab highlighting.
 */
function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-50
                    bg-crisis-bg/90 backdrop-blur-md border-t border-slate-800/50">
      <div className="flex items-center">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            id={item.id}
            to={item.to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center gap-0.5 py-3 transition-all duration-200
              ${isActive
                ? 'text-teal-400'
                : 'text-slate-500 hover:text-slate-300'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`text-xl transition-transform duration-150 ${isActive ? 'scale-110' : 'scale-100'}`}>
                  {item.icon}
                </span>
                <span className={`text-[10px] font-medium ${isActive ? 'text-teal-400' : ''}`}>
                  {item.label}
                </span>
                {/* Active indicator dot */}
                {isActive && (
                  <span className="w-1 h-1 rounded-full bg-teal-400 mt-0.5" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
      {/* iPhone-style home indicator spacer */}
      <div className="h-safe-area-inset-bottom" style={{ height: 'env(safe-area-inset-bottom, 0px)' }} />
    </nav>
  );
}

export default BottomNav;
