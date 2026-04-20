/**
 * Navbar — Top navigation bar.
 * Shows the app logo, current user avatar, and sign-out button.
 */
function Navbar({ user, onSignOut }) {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3
                        bg-crisis-bg/80 backdrop-blur-md border-b border-slate-800/50">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-base shadow-md">
          🚨
        </div>
        <span className="font-bold text-white text-base tracking-tight">
          Crisis<span className="text-teal-400">Alert</span>
        </span>
      </div>

      {/* Right side: user info + sign out */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName || 'User'}
              className="w-7 h-7 rounded-full object-cover border border-slate-700"
            />
          ) : (
            <div className="w-7 h-7 rounded-full bg-teal-700 flex items-center justify-center text-xs font-bold text-white">
              {(user.displayName || user.email || 'U')[0].toUpperCase()}
            </div>
          )}
          <span className="text-xs text-slate-400 max-w-[90px] truncate hidden sm:block">
            {user.displayName || user.email}
          </span>
        </div>

        <button
          id="sign-out-btn"
          onClick={onSignOut}
          className="btn-ghost text-xs py-1.5 px-3"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}

export default Navbar;
