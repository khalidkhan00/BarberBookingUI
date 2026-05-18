import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8081";

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  // ✅ FIX 1: correct form state
  const [form, setForm] = useState({
    name: "",
    identifier: "",
    password: ""
  });

  const navigate = useNavigate();
  const isEmail = (value) => value.includes("@");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const endpoint = isSignUp
        ? `${API_BASE}/role/signUp`
        : `${API_BASE}/role/signIn`;

      // ✅ FIX 3: backend-compatible payload
      const payload = isSignUp
        ? {
            userName: form.name,
            emailId: isEmail(form.identifier) ? form.identifier : null,
            mobileNumber: !isEmail(form.identifier) ? form.identifier : null,
            password: form.password,
            confirmPassword: form.password,
            role: "USER",
            active: true
          }
        : {
            emailId: isEmail(form.identifier) ? form.identifier : null,
            mobileNumber: !isEmail(form.identifier) ? form.identifier : null,
            password: form.password
          };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },

        // ✅ FIX 4: VERY IMPORTANT (session auth)
        credentials: "include",

        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status}`);
      }

      setMsg("✅ Success");

      if (!isSignUp) {
        // navigate("/onboarding");
        const data = await res.json();

localStorage.setItem(
  "emailId",
  data.emailId
);

localStorage.setItem(
  "userName",
  data.userName
);
        navigate("/customer-home");
      }

    } catch (err) {
      console.error(err);
      setMsg(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleProvider = (provider) => {
    window.location.href = `${API_BASE}/oauth2/authorization/${provider}`;
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-700 via-fuchsia-500 to-amber-400">
        <motion.div className="w-[420px] px-8 py-10 rounded-2xl bg-white/20">
          <h1 className="text-3xl font-bold text-white text-center">
            {isSignUp ? "Create Account 🚀" : "Welcome Back 👽"}
          </h1>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {isSignUp && (
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl"
              />
            )}

            <input
              type="text"
              name="identifier"
              placeholder="Email or Phone Number"
              value={form.identifier}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-purple-600 text-white"
            >
              {loading ? "Please wait…" : isSignUp ? "Sign Up" : "Sign In"}
            </button>
          </form>

          <p
            onClick={() => setIsSignUp(!isSignUp)}
            className="mt-6 text-center text-white cursor-pointer"
          >
            {isSignUp
              ? "Already have an account? Sign In"
              : "Don't have an account? Sign Up"}
          </p>

          {msg && (
            <div className="mt-4 text-white bg-black/30 p-3 rounded">
              {msg}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
