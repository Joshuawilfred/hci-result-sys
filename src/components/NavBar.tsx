import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/results", label: "Results" },
  { to: "/transcript", label: "Transcript" },
];

export default function NavBar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center h-16 px-6"
      style={{ backgroundColor: "var(--purple-dark)" }}
    >
      <span className="text-white font-bold text-lg tracking-tight mr-10 whitespace-nowrap">
        IAA Student Portal
      </span>

      <div className="flex items-center gap-1 flex-1">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `relative px-4 py-1.5 text-sm font-medium transition-colors duration-150 rounded-md ${isActive
                ? "text-[#00BCD4]"
                : "text-white/70 hover:text-white"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                    style={{ backgroundColor: "var(--cyan)" }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `relative px-4 py-1.5 text-sm font-medium transition-colors duration-150 rounded-md ${isActive
              ? "text-[#00BCD4]"
              : "text-white/70 hover:text-white"
            }`
          }
        >
          {({ isActive }) => (
            <>
              Profile
              {isActive && (
                <span
                  className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                  style={{ backgroundColor: "var(--cyan)" }}
                />
              )}
            </>
          )}
        </NavLink>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold select-none"
          style={{ backgroundColor: "var(--purple-light)" }}
        >
          JW
        </div>
      </div>
    </nav>
  );
}
