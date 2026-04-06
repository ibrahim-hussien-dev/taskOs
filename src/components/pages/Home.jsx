import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocket, faListCheck, faUserGroup, faUser, faStarOfLife } from "@fortawesome/free-solid-svg-icons";

const cards = [
  { title: "MISSIONS", sub: "Manage your tasks", icon: faListCheck, path: "/todo", color: "#22d3ee", glow: "rgba(34,211,238,0.3)" },
  { title: "CREW", sub: "Browse GitHub users", icon: faUserGroup, path: "/friends", color: "#a78bfa", glow: "rgba(167,139,250,0.3)" },
  { title: "PILOT", sub: "Your profile info", icon: faUser, path: "/profile", color: "#f472b6", glow: "rgba(244,114,182,0.3)" },
];

function Home() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20">

      {/* Hero */}
      <div className="text-center mb-16 float">
        <div className="flex justify-center mb-4">
          <FontAwesomeIcon icon={faRocket} className="text-5xl pixel-glow" style={{ color: "#22d3ee" }} />
        </div>
        <h1 className="font-pixel text-2xl md:text-4xl mb-4 pixel-glow flicker"
          style={{ color: "#a78bfa", lineHeight: "2" }}>
          WELCOME<br />COMMANDER
        </h1>
        <p className="font-orbitron text-xs tracking-widest" style={{ color: "#6b7280" }}>
          ── SELECT YOUR MISSION ──
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl">
        {cards.map((card) => (
          <button key={card.title} onClick={() => navigate(card.path)}
            className="group relative rounded-xl p-6 text-left cursor-pointer transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(10,0,30,0.8)",
              border: `1px solid ${card.color}44`,
              boxShadow: `0 0 20px ${card.glow}`,
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = `0 0 40px ${card.glow}, inset 0 0 20px ${card.glow}`}
            onMouseLeave={e => e.currentTarget.style.boxShadow = `0 0 20px ${card.glow}`}
          >
            {/* Corner decorations */}
            <div className="absolute top-2 left-2 w-3 h-3" style={{ borderTop: `2px solid ${card.color}`, borderLeft: `2px solid ${card.color}` }} />
            <div className="absolute top-2 right-2 w-3 h-3" style={{ borderTop: `2px solid ${card.color}`, borderRight: `2px solid ${card.color}` }} />
            <div className="absolute bottom-2 left-2 w-3 h-3" style={{ borderBottom: `2px solid ${card.color}`, borderLeft: `2px solid ${card.color}` }} />
            <div className="absolute bottom-2 right-2 w-3 h-3" style={{ borderBottom: `2px solid ${card.color}`, borderRight: `2px solid ${card.color}` }} />

            <FontAwesomeIcon icon={card.icon} className="text-3xl mb-4 pixel-glow"
              style={{ color: card.color }} />
            <h2 className="font-pixel text-xs mb-2" style={{ color: card.color }}>
              {card.title}
            </h2>
            <p className="font-orbitron text-xs" style={{ color: "#6b7280" }}>{card.sub}</p>

            <div className="mt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <FontAwesomeIcon icon={faStarOfLife} className="text-xs" style={{ color: card.color }} />
              <span className="font-pixel text-xs" style={{ color: card.color, fontSize: "8px" }}>ENTER</span>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom decoration */}
      <div className="mt-16 font-pixel text-xs" style={{ color: "#374151", fontSize: "8px" }}>
        ★ INSERT COIN TO CONTINUE ★
      </div>
    </div>
  );
}

export default Home;