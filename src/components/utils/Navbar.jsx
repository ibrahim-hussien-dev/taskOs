import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faListCheck,
  faUser,
  faUserGroup,
  faSatellite,
  faBars,
  faXmark,
  faRightFromBracket,
  faRightToBracket,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

function Navbar({ currentUser, isLoggedIn, setIsLoggedIn, setCurrentUser }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false); // ✅ defined here

  const protectedLinks = [
    { name: "Home", path: "/", icon: faHouse },
    { name: "Todo", path: "/todo", icon: faListCheck },
    { name: "Profile", path: "/profile", icon: faUser },
    { name: "Friends", path: "/friends", icon: faUserGroup },
  ];

  const guestLinks = [
    { name: "Home", path: "/", icon: faHouse },
    { name: "Login", path: "/login", icon: faRightToBracket },
    { name: "Signup", path: "/signup", icon: faUserPlus },
  ];

  const links = isLoggedIn ? protectedLinks : guestLinks;

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null); // comes from props
    localStorage.removeItem("loggedInUser");
    setMenuOpen(false); //  defined above
    navigate("/login");
  };

  return (
    <nav
      className="relative border-b border-violet-900/50 px-4 md:px-6 py-3"
      style={{ background: "rgba(10,0,30,0.85)", backdropFilter: "blur(12px)" }}
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flicker">
          <FontAwesomeIcon icon={faSatellite} style={{ color: "#a78bfa" }} />
          <span
            className="font-orbitron font-bold text-base tracking-widest pixel-glow"
            style={{ color: "#a78bfa" }}
          >
            TASK<span style={{ color: "#22d3ee" }}>OS</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-1">
          {links.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className="flex items-center gap-2 px-4 py-2 rounded text-xs font-orbitron tracking-wider transition-all duration-200"
                style={{
                  background: active ? "rgba(124,58,237,0.2)" : "transparent",
                  color: active ? "#a78bfa" : "#6b7280",
                  border: active
                    ? "1px solid rgba(124,58,237,0.5)"
                    : "1px solid transparent",
                  textShadow: active ? "0 0 10px #a78bfa" : "none",
                }}
              >
                <FontAwesomeIcon icon={item.icon} className="text-xs" />
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Avatar + name — desktop */}
          {isLoggedIn && (
            <Link to="/profile" className="hidden md:flex items-center gap-2">
              <div className="flex flex-col items-end">
                {currentUser?.name && (
                  <span
                    className="font-orbitron text-xs"
                    style={{ color: "#e2e8f0" }}
                  >
                    {currentUser.name}
                  </span>
                )}
              </div>
              <div className="relative">
                {currentUser?.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt="avatar"
                    className="w-9 h-9 rounded-full object-cover"
                    style={{
                      border: "2px solid #a78bfa",
                      boxShadow: "0 0 12px rgba(167,139,250,0.5)",
                    }}
                  />
                ) : (
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-pixel text-sm"
                    style={{
                      background: "rgba(167,139,250,0.15)",
                      border: "2px solid #a78bfa",
                      boxShadow: "0 0 12px rgba(167,139,250,0.5)",
                      color: "#a78bfa",
                    }}
                  >
                    {currentUser?.name
                      ? currentUser.name[0].toUpperCase()
                      : "?"}
                  </div>
                )}
                <div
                  className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full"
                  style={{
                    background: "#22c55e",
                    border: "2px solid #020008",
                    boxShadow: "0 0 4px #22c55e",
                  }}
                />
              </div>
            </Link>
          )}

          {/* Logout — desktop */}
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="hidden md:flex items-center gap-2 px-3 py-2 rounded text-xs font-orbitron tracking-wider cursor-pointer transition-all"
              style={{
                color: "#ef4444",
                border: "1px solid rgba(239,68,68,0.3)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow =
                  "0 0 10px rgba(239,68,68,0.3)")
              }
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <FontAwesomeIcon icon={faRightFromBracket} />
              LOGOUT
            </button>
          )}

          {/* Hamburger — mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded cursor-pointer"
            style={{
              color: "#a78bfa",
              border: "1px solid rgba(167,139,250,0.3)",
            }}
          >
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden mt-3 pb-3 flex flex-col gap-1"
          style={{ borderTop: "1px solid rgba(167,139,250,0.15)" }}
        >
          {/* Mobile avatar */}
          {isLoggedIn && (
            <Link
              to="/profile"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3"
            >
              <div className="relative">
                {currentUser?.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt="avatar"
                    className="w-8 h-8 rounded-full object-cover"
                    style={{ border: "2px solid #a78bfa" }}
                  />
                ) : (
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-pixel text-xs"
                    style={{
                      background: "rgba(167,139,250,0.15)",
                      border: "2px solid #a78bfa",
                      color: "#a78bfa",
                    }}
                  >
                    {currentUser?.name
                      ? currentUser.name[0].toUpperCase()
                      : "?"}
                  </div>
                )}
              </div>
              <span
                className="font-orbitron text-xs"
                style={{ color: "#e2e8f0" }}
              >
                {currentUser?.name || "PILOT"}
              </span>
            </Link>
          )}

          {links.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded text-xs font-orbitron tracking-wider transition-all"
                style={{
                  background: active ? "rgba(124,58,237,0.2)" : "transparent",
                  color: active ? "#a78bfa" : "#6b7280",
                  border: active
                    ? "1px solid rgba(124,58,237,0.3)"
                    : "1px solid transparent",
                }}
              >
                <FontAwesomeIcon icon={item.icon} />
                {item.name}
              </Link>
            );
          })}

          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded text-xs font-orbitron tracking-wider cursor-pointer mt-1"
              style={{
                color: "#ef4444",
                border: "1px solid rgba(239,68,68,0.2)",
              }}
            >
              <FontAwesomeIcon icon={faRightFromBracket} />
              LOGOUT
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
