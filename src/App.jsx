import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/utils/Navbar";
import Home from "./components/pages/Home";
import Todo from "./components/pages/Todo";
import TaskDetail from "./components/pages/TaskDetail";
import Profile from "./components/pages/Profile";
import Friends from "./components/pages/Friends";
import FriendDetail from "./components/pages/FriendDetail";
import "./App.css";

const App = () => {
  const [todoTasks, setTodoTasks] = useState([]);
  const [userInfo, setuserInfo] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTodoTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    const savedUser = localStorage.getItem("userInfo");
    if (savedUser) setuserInfo(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(todoTasks));
  }, [todoTasks]);

  useEffect(() => {
    localStorage.setItem("userInfo", JSON.stringify(userInfo));
  }, [userInfo]);

  return (
    <BrowserRouter>
      <div
        className="relative min-h-screen text-white overflow-x-hidden"
        style={{ background: "#020008" }}
      >
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="stars-sm" />
          <div className="stars-md" />
          <div className="stars-lg" />
        </div>
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <div
            className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{
              background: "radial-gradient(circle, #7c3aed, transparent)",
              top: "10%",
              left: "5%",
            }}
          />
          <div
            className="absolute w-80 h-80 rounded-full opacity-10 blur-3xl"
            style={{
              background: "radial-gradient(circle, #0ea5e9, transparent)",
              top: "40%",
              right: "10%",
            }}
          />
          <div
            className="absolute w-72 h-72 rounded-full opacity-10 blur-3xl"
            style={{
              background: "radial-gradient(circle, #ec4899, transparent)",
              bottom: "10%",
              left: "30%",
            }}
          />
        </div>
        <div className="fixed inset-0 z-10 pointer-events-none scanlines" />
        <div className="relative z-20">
          <Navbar userInfo={userInfo} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/todo"
              element={
                <Todo todoTasks={todoTasks} setTodoTasks={setTodoTasks} />
              }
            />
            <Route
              path="/todo/:id"
              element={
                <TaskDetail todoTasks={todoTasks} setTodoTasks={setTodoTasks} />
              }
            />
            <Route
              path="/profile"
              element={
                <Profile userInfo={userInfo} setuserInfo={setuserInfo} />
              }
            />
            <Route path="/friends" element={<Friends />} />
            <Route path="/friends/:id" element={<FriendDetail />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
