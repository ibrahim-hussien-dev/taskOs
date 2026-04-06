import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft, faUser, faCodeBranch, faUsers,
  faUserGroup, faLocationDot, faLink, faCircle,
  faStar, faArrowUpRightFromSquare
} from "@fortawesome/free-solid-svg-icons";

function FriendDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [friend, setFriend] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // We only have the id, so we fetch the users list and find by id
    fetch("https://api.github.com/users")
      .then((r) => r.json())
      .then((data) => {
        const found = data.find((u) => u.id == id);
        if (found) {
          // Fetch full profile using their login
          return fetch(`https://api.github.com/users/${found.login}`)
            .then((r) => r.json())
            .then((fullProfile) => setFriend(fullProfile));
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
        style={{ borderColor: "#f472b6", borderTopColor: "transparent" }} />
      <p className="font-pixel text-xs" style={{ color: "#f472b6", fontSize: "8px" }}>
        SCANNING CREW MEMBER...
      </p>
    </div>
  );

  if (!friend) return (
    <div className="flex flex-col items-center justify-center min-h-screen font-pixel"
      style={{ color: "#6b7280" }}>
      <p className="text-xs mb-4">CREW MEMBER NOT FOUND</p>
      <button onClick={() => navigate("/friends")}
        className="text-xs cursor-pointer" style={{ color: "#f472b6" }}>
        ← RETURN TO CREW
      </button>
    </div>
  );

  const stats = [
    { label: "REPOS", value: friend.public_repos, icon: faCodeBranch },
    { label: "FOLLOWERS", value: friend.followers, icon: faUsers },
    { label: "FOLLOWING", value: friend.following, icon: faUserGroup },
    { label: "GISTS", value: friend.public_gists, icon: faStar },
  ];

  return (
    <div className="max-w-xl mx-auto px-6 py-12">

      {/* Back */}
      <button onClick={() => navigate("/friends")}
        className="inline-flex items-center gap-2 font-orbitron text-xs tracking-wider mb-10 cursor-pointer transition-all"
        style={{ color: "#6b7280" }}
        onMouseEnter={e => e.currentTarget.style.color = "#f472b6"}
        onMouseLeave={e => e.currentTarget.style.color = "#6b7280"}>
        <FontAwesomeIcon icon={faArrowLeft} />
        RETURN TO CREW
      </button>

      {/* Card */}
      <div className="relative rounded-xl p-8"
        style={{
          background: "rgba(10,0,30,0.85)",
          border: "1px solid rgba(244,114,182,0.3)",
          boxShadow: "0 0 40px rgba(244,114,182,0.1)",
        }}>

        {/* Corner decorations */}
        {["top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3"].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-4 h-4`} style={{
            borderTop: i < 2 ? "2px solid #f472b6" : "none",
            borderBottom: i >= 2 ? "2px solid #f472b6" : "none",
            borderLeft: i % 2 === 0 ? "2px solid #f472b6" : "none",
            borderRight: i % 2 === 1 ? "2px solid #f472b6" : "none",
          }} />
        ))}

        {/* Avatar + name */}
        <div className="flex items-center gap-5 mb-8">
          <div className="relative float">
            <img src={friend.avatar_url} alt={friend.login}
              className="w-20 h-20 rounded-full"
              style={{
                border: "3px solid rgba(244,114,182,0.5)",
                boxShadow: "0 0 25px rgba(244,114,182,0.3)",
              }} />
            <FontAwesomeIcon icon={faCircle}
              className="absolute -bottom-1 -right-1 text-sm"
              style={{ color: "#22c55e", filter: "drop-shadow(0 0 6px #22c55e)" }} />
          </div>
          <div>
            <h1 className="font-pixel text-sm mb-1 pixel-glow" style={{ color: "#f472b6" }}>
              {friend.name || friend.login}
            </h1>
            <p className="font-orbitron text-xs" style={{ color: "#6b7280" }}>
              @{friend.login}
            </p>
          </div>
        </div>

        {/* Bio */}
        {friend.bio && (
          <div className="mb-6 px-4 py-3 rounded-lg font-orbitron text-xs leading-5"
            style={{
              background: "rgba(244,114,182,0.05)",
              border: "1px solid rgba(244,114,182,0.15)",
              color: "#9ca3af",
            }}>
            {friend.bio}
          </div>
        )}

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {stats.map(({ label, value, icon }) => (
            <div key={label} className="rounded-lg px-4 py-3 flex items-center gap-3"
              style={{
                background: "rgba(244,114,182,0.05)",
                border: "1px solid rgba(244,114,182,0.15)",
              }}>
              <FontAwesomeIcon icon={icon} className="text-xs" style={{ color: "#f472b6" }} />
              <div>
                <p className="font-orbitron text-xs font-bold" style={{ color: "#e2e8f0" }}>{value ?? 0}</p>
                <p className="font-orbitron text-xs" style={{ color: "#6b7280", fontSize: "9px" }}>{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Meta info */}
        <div className="flex flex-col gap-2 mb-6 pt-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          {friend.location && (
            <div className="flex items-center gap-2 font-orbitron text-xs" style={{ color: "#6b7280" }}>
              <FontAwesomeIcon icon={faLocationDot} style={{ color: "#f472b6" }} />
              {friend.location}
            </div>
          )}
          {friend.blog && (
            <div className="flex items-center gap-2 font-orbitron text-xs" style={{ color: "#6b7280" }}>
              <FontAwesomeIcon icon={faLink} style={{ color: "#f472b6" }} />
              <a href={friend.blog} target="_blank" rel="noreferrer"
                style={{ color: "#22d3ee" }}
                onMouseEnter={e => e.currentTarget.style.textShadow = "0 0 8px #22d3ee"}
                onMouseLeave={e => e.currentTarget.style.textShadow = "none"}>
                {friend.blog}
              </a>
            </div>
          )}
          {friend.company && (
            <div className="flex items-center gap-2 font-orbitron text-xs" style={{ color: "#6b7280" }}>
              <FontAwesomeIcon icon={faUser} style={{ color: "#f472b6" }} />
              {friend.company}
            </div>
          )}
        </div>

        {/* GitHub link */}
        <a href={friend.html_url} target="_blank" rel="noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-pixel text-xs tracking-widest cursor-pointer transition-all hover:scale-105"
          style={{
            background: "rgba(244,114,182,0.1)",
            border: "1px solid rgba(244,114,182,0.4)",
            color: "#f472b6",
            boxShadow: "0 0 15px rgba(244,114,182,0.15)",
            fontSize: "9px",
          }}
          onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 30px rgba(244,114,182,0.4)"}
          onMouseLeave={e => e.currentTarget.style.boxShadow = "0 0 15px rgba(244,114,182,0.15)"}>
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
          VIEW GITHUB PROFILE
        </a>
      </div>
    </div>
  );
}

export default FriendDetail;