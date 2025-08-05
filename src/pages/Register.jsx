import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const nav = useNavigate();

  const submitHandle = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: u, password: p }),
      });

      const text = await res.text();
      if (!res.ok) {
        console.error("Server error:", text);
        alert(text);
        return;
      }

      alert("User registered successfully");
      nav("/login");
    } catch (err) {
      console.error("Request failed:", err);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gradient-to-r from-[#c8e9d3] to-pink-200">
      <form
        onSubmit={submitHandle}
        className="bg-white shadow-xl p-8 rounded-xl flex flex-col gap-4"
      >
        <h1 className="text-3xl text-center text-gray-700 font-bold mb-4">
          Register
        </h1>
        <input
          type="text"
          className="bg-gray-100 px-4 py-2 rounded text-center text-gray-700"
          value={u}
          onChange={(e) => setU(e.target.value)}
          placeholder="Enter username"
        />
        <input
          type="password"
          className="bg-gray-100 px-4 py-2 rounded text-center text-gray-700"
          value={p}
          onChange={(e) => setP(e.target.value)}
          placeholder="Enter password"
        />
        <button className="bg-purple-400 text-white py-2 rounded hover:bg-purple-600">
          Register
        </button>
        <p
          className="text-sm text-center text-gray-600 cursor-pointer"
          onClick={() => nav("/login")}
        >
          Already a user? Login
        </p>
      </form>
    </div>
  );
};

export default Register;
