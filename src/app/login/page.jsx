"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated, login } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/");
    }
  }, [router]);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter username and password !");
      return;
    }
    setLoading(true);

    const result = login(username, password);

    if (!result.success) {
      setError(result.message);
      setLoading(false);
      return;
    }
    router.replace("/");
  }

  return (
    <main className="login-page">
      <div className="login-background-shape shape-one"></div>
      <div className="login-background-shape shape-two"></div>

      <div className="login-container">
        <div className="login-brand">
          <h1> EnglishQA 2 </h1>
          <p> English Grammar Questions & Quiz </p>
        </div>

        <div className="login-card">
          <div className="login-card-header">
            <h2> Welcome Back </h2>
            <p> Sign in to continue to EnglishQA 2 </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username"> Username </label>
              <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" autoComplete="username" />
            </div>

            <div className="form-group">
              <label htmlFor="password"> Password </label>
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" autoComplete="current-password" />
            </div>

            {error && (
              <div className="login-error"> {error} </div>
            )}

            <button type="submit" disabled={loading} className="login-button"> {loading ? "Signing in..." : "Login"} </button>
          </form>

          <div className="demo-account">
            <span> Demo account </span>
            <strong> admin / admin123 </strong>
          </div>
        </div>
      </div>
    </main>
  );
}