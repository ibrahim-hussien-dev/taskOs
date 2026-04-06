import { useParams, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faCircleCheck,
  faClock,
  faHashtag,
  faShield,
  faFloppyDisk,
} from "@fortawesome/free-solid-svg-icons";

function TaskDetail({ todoTasks, setTodoTasks }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = todoTasks.find((t) => t.id == id);

  const updateDetails = (value) => {
    setTodoTasks(
      todoTasks.map((t) => (t.id == id ? { ...t, details: value } : t)),
    );
  };

  if (!task)
    return (
      <div
        className="flex flex-col items-center justify-center min-h-screen font-pixel"
        style={{ color: "#6b7280" }}
      >
        <p className="text-xs mb-4">MISSION NOT FOUND</p>
        <button
          onClick={() => navigate("/todo")}
          className="text-xs cursor-pointer"
          style={{ color: "#22d3ee" }}
        >
          ← RETURN TO BASE
        </button>
      </div>
    );

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      {/* Back */}
      <button
        onClick={() => navigate("/todo")}
        className="inline-flex items-center gap-2 font-orbitron text-xs tracking-wider mb-10 cursor-pointer transition-all"
        style={{ color: "#6b7280" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#22d3ee")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}
      >
        <FontAwesomeIcon icon={faArrowLeft} />
        RETURN TO BASE
      </button>

      {/* Card */}
      <div
        className="relative rounded-xl p-8"
        style={{
          background: "rgba(10,0,30,0.85)",
          border: `1px solid ${task.completed ? "rgba(34,197,94,0.3)" : "rgba(34,211,238,0.3)"}`,
          boxShadow: task.completed
            ? "0 0 30px rgba(34,197,94,0.1)"
            : "0 0 30px rgba(34,211,238,0.1)",
        }}
      >
        {/* Corner decorations */}
        {[
          "top-3 left-3",
          "top-3 right-3",
          "bottom-3 left-3",
          "bottom-3 right-3",
        ].map((pos, i) => (
          <div
            key={i}
            className={`absolute ${pos} w-4 h-4`}
            style={{
              borderTop:
                i < 2
                  ? `2px solid ${task.completed ? "#22c55e" : "#22d3ee"}`
                  : "none",
              borderBottom:
                i >= 2
                  ? `2px solid ${task.completed ? "#22c55e" : "#22d3ee"}`
                  : "none",
              borderLeft:
                i % 2 === 0
                  ? `2px solid ${task.completed ? "#22c55e" : "#22d3ee"}`
                  : "none",
              borderRight:
                i % 2 === 1
                  ? `2px solid ${task.completed ? "#22c55e" : "#22d3ee"}`
                  : "none",
            }}
          />
        ))}

        {/* Status badge */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6 font-orbitron text-xs tracking-wider"
          style={{
            background: task.completed
              ? "rgba(34,197,94,0.1)"
              : "rgba(34,211,238,0.1)",
            border: `1px solid ${task.completed ? "rgba(34,197,94,0.4)" : "rgba(34,211,238,0.4)"}`,
            color: task.completed ? "#22c55e" : "#22d3ee",
          }}
        >
          <FontAwesomeIcon icon={task.completed ? faCircleCheck : faClock} />
          {task.completed ? "MISSION COMPLETE" : "IN PROGRESS"}
        </div>

        {/* Title */}
        <h1
          className="font-orbitron text-xl font-bold mb-6 tracking-wide"
          style={{ color: task.completed ? "#22c55e" : "#e2e8f0" }}
        >
          {task.title}
        </h1>

        {/* Meta */}
        <div
          className="flex flex-col gap-3 pb-6"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
        >
          <div
            className="flex items-center gap-3 font-orbitron text-xs"
            style={{ color: "#6b7280" }}
          >
            <FontAwesomeIcon icon={faHashtag} />
            MISSION ID: {task.id}
          </div>
          <div
            className="flex items-center gap-3 font-orbitron text-xs"
            style={{ color: "#6b7280" }}
          >
            <FontAwesomeIcon icon={faShield} />
            STATUS: {task.completed ? "COMPLETED" : "ACTIVE"}
          </div>
        </div>

        {/* Details input */}
        <div className="mt-6">
          <label
            className="flex items-center gap-2 font-orbitron text-xs tracking-widest mb-3"
            style={{ color: "#22d3ee" }}
          >
            <FontAwesomeIcon icon={faFloppyDisk} />
            MISSION DETAILS
          </label>
          <textarea
            rows={4}
            placeholder="Add mission details here..."
            value={task.details || ""}
            onChange={(e) => updateDetails(e.target.value)}
            className="w-full rounded-lg px-4 py-3 font-orbitron text-xs tracking-wide focus:outline-none resize-none transition-all"
            style={{
              background: "rgba(34,211,238,0.05)",
              border: "1px solid rgba(34,211,238,0.2)",
              color: "#e2e8f0",
            }}
            onFocus={(e) =>
              (e.target.style.border = "1px solid rgba(34,211,238,0.6)")
            }
            onBlur={(e) =>
              (e.target.style.border = "1px solid rgba(34,211,238,0.2)")
            }
          />
          <p
            className="font-orbitron mt-2"
            style={{ color: "#374151", fontSize: "9px" }}
          >
            ★ DETAILS AUTO-SAVE AS YOU TYPE
          </p>
        </div>
      </div>
    </div>
  );
}

export default TaskDetail;
