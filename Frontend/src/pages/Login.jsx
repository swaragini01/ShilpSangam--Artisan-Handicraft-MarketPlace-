import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore.js";
import { apiRequest } from "../lib/api.js";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setStatus("Checking backend...");
    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      login({ ...data.user, token: data.token, kycStatus: data.user?.kycStatus });
      navigate("/profile");
    } catch (error) {
      const accounts = JSON.parse(localStorage.getItem("artisan_accounts") || "[]");
      const account = accounts.find((item) => item.email === email.trim().toLowerCase() && item.password === password);
      if (!account) {
        setStatus(error.message || "No account found with these login details.");
        return;
      }
      login(account);
      navigate("/profile");
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">Welcome back</span>
        <h1>Login to your profile</h1>
        <label>Email<input value={email} onChange={(event) => setEmail(event.target.value)} /></label>
        <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
        <button className="primary-button w-full justify-center">Login</button>
        {status && <p className="text-center text-xs text-smoke">{status}</p>}
        <p className="text-center text-sm text-smoke">New to ShilpSangam? <Link to="/register" className="text-terracotta">Create account</Link></p>
      </form>
    </section>
  );
}
