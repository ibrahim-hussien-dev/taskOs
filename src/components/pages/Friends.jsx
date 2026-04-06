import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserGroup, faArrowUpRightFromSquare, faCircle } from "@fortawesome/free-solid-svg-icons";

function Friends() {
  const [friends, setFriends] = useState([]);
  const navigate = useNavigate();

  const fetchFriends = async () => {
    const response = await fetch("https://api.github.com/users");
    const data = await response.json();
    setFriends(data);
  };

  useEffect(() => {
    fetchFriends();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <FontAwesomeIcon icon={faUserGroup} className="pixel-glow" style={{ color: "#f472b6" }} />
          <h2 className="font-pixel text-lg pixel-glow" style={{ color: "#f472b6" }}>CREW</h2>
        </div>
        <p className="font-orbitron text-xs tracking-widest" style={{ color: "#6b7280" }}>
          {friends.length} CREW MEMBERS DETECTED
        </p>
      </div>

      {/* Grid */}
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {friends.map((friend, i) => (
          <li key={friend.id}
            className="group relative rounded-xl p-4 flex flex-col items-center gap-3 cursor-pointer transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(10,0,30,0.8)",
              border: "1px solid rgba(244,114,182,0.15)",
              animationDelay: `${i * 0.05}s`,
            }}
            onClick={() => navigate(`/friends/${friend.id}`)}
            onMouseEnter={e => {
              e.currentTarget.style.border = "1px solid rgba(244,114,182,0.5)";
              e.currentTarget.style.boxShadow = "0 0 20px rgba(244,114,182,0.2)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.border = "1px solid rgba(244,114,182,0.15)";
              e.currentTarget.style.boxShadow = "none";
            }}>

            {/* Corner accents */}
            <div className="absolute top-2 left-2 w-2 h-2 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ borderTop: "1px solid #f472b6", borderLeft: "1px solid #f472b6" }} />
            <div className="absolute top-2 right-2 w-2 h-2 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ borderTop: "1px solid #f472b6", borderRight: "1px solid #f472b6" }} />

            {/* Avatar */}
            <div className="relative">
              <img src={friend.avatar_url} alt={friend.login}
                className="w-12 h-12 rounded-full"
                style={{ border: "2px solid rgba(244,114,182,0.3)", boxShadow: "0 0 10px rgba(244,114,182,0.2)" }} />
              <FontAwesomeIcon icon={faCircle}
                className="absolute -bottom-1 -right-1 text-xs"
                style={{ color: "#22c55e", filter: "drop-shadow(0 0 4px #22c55e)" }} />
            </div>

            {/* Name */}
            <span className="font-orbitron text-xs tracking-wide text-center"
              style={{ color: "#e2e8f0" }}>
              {friend.login}
            </span>

            {/* Link */}
            <a href={friend.html_url} target="_blank" rel="noreferrer"
              onClick={e => e.stopPropagation()}
              className="flex items-center gap-1 font-orbitron text-xs opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ color: "#f472b6", fontSize: "10px" }}>
              VIEW <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-xs" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Friends;