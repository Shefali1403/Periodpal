import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser } from "@fortawesome/free-regular-svg-icons";
import { useNavigate } from "react-router-dom";
import { useTracker } from "../context/TrackerContext";

const Login = () => {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const nav = useNavigate();
  const { login } = useTracker();

  const submitHandle = async (e) => {
    e.preventDefault();
    try {
      await login({ username: u, password: p });

      nav("/");
    } catch (err) {
      console.error("Login failed", err);
      alert("Login failed!");
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-[#c8e9d3] to-pink-200">
      <FontAwesomeIcon
        icon={faCircleUser}
        className="text-6xl text-white mb-4"
      />
      <h1 className="text-3xl text-center text-gray-700 font-bold mb-4">
        Login
      </h1>
      <form
        onSubmit={submitHandle}
        className="bg-white shadow-xl p-8 rounded-xl flex flex-col gap-4"
      >
        <input
          type="text"
          className="bg-gray-100 px-4 py-2 rounded text-center text-gray-700"
          value={u}
          onChange={(e) => setU(e.target.value)}
          placeholder="Enter username"
        />
        <input
          type="password"
          className="bg-gray-100 text-gray-700 px-4 py-2 rounded text-center"
          value={p}
          onChange={(e) => setP(e.target.value)}
          placeholder="Enter password"
        />
        <button className="bg-purple-400 text-white py-2 rounded hover:bg-purple-600">
          Login
        </button>
        <p
          className="text-sm text-center cursor-pointer"
          onClick={() => nav("/register")}
        >
          New User? Register
        </p>
      </form>
    </div>
  );
};

export default Login;
