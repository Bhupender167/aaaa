"use client";

import { useState, useEffect, type ChangeEvent } from "react";

type User = {
  email: string;
  password: string;
};

export default function Cred() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState<User>({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) setUser(storedUser);
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.find((u) => u.email === form.email)) {
      setMessage("User already exists");
      return;
    }

    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));

    setMessage("Signup successful, please login");
    setMode("login");
  };

  const handleLogin = () => {
    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

    const validUser = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!validUser) {
      setMessage("Invalid credentials");
      return;
    }

    localStorage.setItem("loggedInUser", validUser.email);
    setUser(validUser.email);
    setMessage("");
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md w-80">
        
        {user ? (
          <>
            <h2 className="text-lg font-semibold mb-4">
              Welcome {user}
            </h2>
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 text-white py-2 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            {/* Toggle */}
            <div className="flex mb-4">
              <button
                onClick={() => setMode("login")}
                className={`flex-1 py-2 ${
                  mode === "login" ? "bg-blue-500 text-white" : ""
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setMode("signup")}
                className={`flex-1 py-2 ${
                  mode === "signup" ? "bg-green-500 text-white" : ""
                }`}
              >
                Signup
              </button>
            </div>

            {/* Inputs */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full mb-3 p-2 border rounded"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full mb-3 p-2 border rounded"
            />

            <button
              onClick={mode === "login" ? handleLogin : handleSignup}
              className={`w-full py-2 text-white rounded ${
                mode === "login" ? "bg-blue-500" : "bg-green-500"
              }`}
            >
              {mode === "login" ? "Login" : "Signup"}
            </button>

            {message && (
              <p className="mt-3 text-sm text-center text-gray-600">
                {message}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}