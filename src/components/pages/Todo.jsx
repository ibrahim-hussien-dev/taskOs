import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash, faBolt, faCircleCheck, faClock, faFilter } from "@fortawesome/free-solid-svg-icons";

function Todo({ todoTasks, setTodoTasks }) {
  const [filter, setFilter] = useState("all");

  const filteredTasks = todoTasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });

  const addTask = (newTaskTitle) => {
    if (newTaskTitle) {
      setTodoTasks([...todoTasks, { title: newTaskTitle, id: Date.now(), completed: false }]);
    }
  };

  const deleteTask = (id) => {
    setTodoTasks(todoTasks.filter((task) => task.id != id));
  };

  const toggleTask = (id) => {
    setTodoTasks(todoTasks.map((task) =>
      task.id == id ? { ...task, completed: !task.completed } : task
    ));
  };

  const remaining = todoTasks.filter(t => !t.completed).length;

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <FontAwesomeIcon icon={faBolt} className="pixel-glow" style={{ color: "#22d3ee" }} />
          <h2 className="font-pixel text-lg pixel-glow" style={{ color: "#22d3ee" }}>MISSIONS</h2>
        </div>
        <p className="font-orbitron text-xs tracking-widest" style={{ color: "#6b7280" }}>
          {remaining} ACTIVE MISSION{remaining !== 1 ? "S" : ""} REMAINING
        </p>
      </div>

      {/* Input */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          id="taskInput"
          placeholder="NEW MISSION..."
          className="flex-1 px-4 py-3 text-sm font-orbitron tracking-wider focus:outline-none"
          style={{
            background: "rgba(10,0,30,0.8)",
            border: "1px solid rgba(34,211,238,0.3)",
            borderRadius: "8px",
            color: "#e2e8f0",
            boxShadow: "0 0 10px rgba(34,211,238,0.1)",
          }}
          onFocus={e => e.target.style.border = "1px solid rgba(34,211,238,0.8)"}
          onBlur={e => e.target.style.border = "1px solid rgba(34,211,238,0.3)"}
        />
        <button
          onClick={() => {
            addTask(document.getElementById("taskInput").value);
            document.getElementById("taskInput").value = "";
          }}
          className="px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 hover:scale-105 font-orbitron text-xs tracking-wider"
          style={{
            background: "rgba(34,211,238,0.15)",
            border: "1px solid rgba(34,211,238,0.5)",
            color: "#22d3ee",
            boxShadow: "0 0 15px rgba(34,211,238,0.2)",
          }}
          onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 25px rgba(34,211,238,0.5)"}
          onMouseLeave={e => e.currentTarget.style.boxShadow = "0 0 15px rgba(34,211,238,0.2)"}
        >
          <FontAwesomeIcon icon={faPlus} />
        </button>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-6">
        <FontAwesomeIcon icon={faFilter} className="text-xs self-center" style={{ color: "#6b7280" }} />
        {["all", "active", "completed"].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className="px-3 py-1 rounded text-xs font-orbitron tracking-wider cursor-pointer transition-all"
            style={{
              background: filter === f ? "rgba(167,139,250,0.2)" : "transparent",
              border: filter === f ? "1px solid rgba(167,139,250,0.5)" : "1px solid rgba(107,114,128,0.3)",
              color: filter === f ? "#a78bfa" : "#6b7280",
              boxShadow: filter === f ? "0 0 10px rgba(167,139,250,0.2)" : "none",
            }}>
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Task list */}
      <ul className="flex flex-col gap-2">
        {filteredTasks.map((task, i) => (
          <li key={task.id}
            className="group flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200"
            style={{
              background: "rgba(10,0,30,0.7)",
              border: task.completed ? "1px solid rgba(107,114,128,0.2)" : "1px solid rgba(34,211,238,0.15)",
              animationDelay: `${i * 0.05}s`,
            }}
            onMouseEnter={e => !task.completed && (e.currentTarget.style.border = "1px solid rgba(34,211,238,0.4)")}
            onMouseLeave={e => e.currentTarget.style.border = task.completed ? "1px solid rgba(107,114,128,0.2)" : "1px solid rgba(34,211,238,0.15)"}
          >
            {/* Checkbox */}
            <button onClick={() => toggleTask(task.id)}
              className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center cursor-pointer transition-all"
              style={{
                border: task.completed ? "2px solid #22c55e" : "2px solid rgba(34,211,238,0.4)",
                background: task.completed ? "rgba(34,197,94,0.2)" : "transparent",
                boxShadow: task.completed ? "0 0 8px rgba(34,197,94,0.4)" : "none",
              }}>
              {task.completed && <FontAwesomeIcon icon={faCircleCheck} className="text-xs" style={{ color: "#22c55e" }} />}
            </button>

            {/* Status icon */}
            <FontAwesomeIcon
              icon={task.completed ? faCircleCheck : faClock}
              className="text-xs flex-shrink-0"
              style={{ color: task.completed ? "#22c55e" : "#22d3ee" }} />

            {/* Title */}
            <Link to={`/todo/${task.id}`}
              className="flex-1 font-orbitron text-xs tracking-wide transition-colors"
              style={{
                color: task.completed ? "#4b5563" : "#e2e8f0",
                textDecoration: task.completed ? "line-through" : "none",
              }}>
              {task.title}
            </Link>

            {/* Delete */}
            <button onClick={() => deleteTask(task.id)}
              className="opacity-0 group-hover:opacity-100 cursor-pointer transition-all px-2 py-1 rounded text-xs"
              style={{ color: "#ef4444" }}
              onMouseEnter={e => e.currentTarget.style.textShadow = "0 0 8px #ef4444"}
              onMouseLeave={e => e.currentTarget.style.textShadow = "none"}>
              <FontAwesomeIcon icon={faTrash} />
            </button>
          </li>
        ))}
        {filteredTasks.length === 0 && (
          <li className="text-center py-12 font-pixel" style={{ color: "#374151", fontSize: "10px" }}>
            NO MISSIONS FOUND
          </li>
        )}
      </ul>
    </div>
  );
}

export default Todo;