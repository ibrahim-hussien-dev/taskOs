import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faListCheck,
  faUser,
  faUserGroup,
  faSatellite,
} from "@fortawesome/free-solid-svg-icons";

const navigation = [
  { name: "Home", path: "/", icon: faHouse },
  { name: "Todo", path: "/todo", icon: faListCheck },
  { name: "Profile", path: "/profile", icon: faUser },
  { name: "Friends", path: "/friends", icon: faUserGroup },
];

function Navbar({ userInfo }) {
  const location = useLocation();

  return (
    <nav
      className="relative border-b border-violet-900/50 px-6 py-3 flex items-center justify-between"
      style={{ background: "rgba(10,0,30,0.85)", backdropFilter: "blur(12px)" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 flicker">
        <FontAwesomeIcon icon={faSatellite} style={{ color: "#a78bfa" }} />
        <span
          className="font-orbitron font-bold text-base tracking-widest pixel-glow"
          style={{ color: "#a78bfa" }}
        >
          TASK<span style={{ color: "#22d3ee" }}>OS</span>
        </span>
      </div>

      {/* Links */}
      <div className="flex gap-1">
        {navigation.map((item) => {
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

      {/* Avatar + name */}
      <Link to="/profile" className="flex items-center gap-2 group">
        <div className="flex flex-col items-end">
          {userInfo.name && (
            <span
              className="font-orbitron text-xs tracking-wide"
              style={{ color: "#e2e8f0" }}
            >
              {userInfo.name}
            </span>
          )}
          {userInfo.email && (
            <span
              className="font-orbitron"
              style={{ color: "#6b7280", fontSize: "9px" }}
            >
              {userInfo.email}
            </span>
          )}
        </div>
        <div className="relative">
          {userInfo.avatar ? (
            <img
              src={userInfo.avatar}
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
              {userInfo.name ? userInfo.name[0].toUpperCase() : "?"}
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
    </nav>
  );
}

export default Navbar;
