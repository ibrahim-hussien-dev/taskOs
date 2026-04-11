import "./App.css";
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/utils/Navbar";
import Home from "./components/pages/Home";
import Todo from "./components/pages/Todo";
import TaskDetail from "./components/pages/TaskDetail";
import Profile from "./components/pages/Profile";
import Friends from "./components/pages/Friends";
import FriendDetail from "./components/pages/FriendDetail";
import Login from "./components/pages/Login";
import Signup from "./components/pages/Signup";

const Protected = ({ isLoggedIn, children }) => {
  if (!isLoggedIn) return <Navigate to="/login" />;
  return children;
};

const App = () => {
  const [todoTasks, setTodoTasks] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Load tasks
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTodoTasks(JSON.parse(saved));
  }, []);

  // Check if someone is already logged in on page load
  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      setCurrentUser(JSON.parse(loggedInUser));
      setIsLoggedIn(true);
    }
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(todoTasks));
  }, [todoTasks]);

  return (
    <BrowserRouter>
      <div className="relative min-h-screen text-white overflow-x-hidden" style={{ background: "#020008" }}>
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="stars-sm" /><div className="stars-md" /><div className="stars-lg" />
        </div>
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, #7c3aed, transparent)", top: "10%", left: "5%" }} />
          <div className="absolute w-80 h-80 rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, #0ea5e9, transparent)", top: "40%", right: "10%" }} />
          <div className="absolute w-72 h-72 rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, #ec4899, transparent)", bottom: "10%", left: "30%" }} />
        </div>
        <div className="fixed inset-0 z-10 pointer-events-none scanlines" />
        <div className="relative z-20">
          <Navbar
            currentUser={currentUser}
            isLoggedIn={isLoggedIn}
            setIsLoggedIn={setIsLoggedIn}
            setCurrentUser={setCurrentUser}
          />
          <Routes>
            <Route path="/" element={<Home isLoggedIn={isLoggedIn} />} />
            <Route path="/login" element={
              isLoggedIn ? <Navigate to="/" /> :
              <Login setIsLoggedIn={setIsLoggedIn} setCurrentUser={setCurrentUser} />
            } />
            <Route path="/signup" element={
              isLoggedIn ? <Navigate to="/" /> :
              <Signup setIsLoggedIn={setIsLoggedIn} setCurrentUser={setCurrentUser} />
            } />
            <Route path="/todo" element={
              <Protected isLoggedIn={isLoggedIn}>
                <Todo todoTasks={todoTasks} setTodoTasks={setTodoTasks} />
              </Protected>
            } />
            <Route path="/todo/:id" element={
              <Protected isLoggedIn={isLoggedIn}>
                <TaskDetail todoTasks={todoTasks} setTodoTasks={setTodoTasks} />
              </Protected>
            } />
            <Route path="/profile" element={
              <Protected isLoggedIn={isLoggedIn}>
                <Profile currentUser={currentUser} setCurrentUser={setCurrentUser} />
              </Protected>
            } />
            <Route path="/friends" element={
              <Protected isLoggedIn={isLoggedIn}><Friends /></Protected>
            } />
            <Route path="/friends/:id" element={
              <Protected isLoggedIn={isLoggedIn}><FriendDetail /></Protected>
            } />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;