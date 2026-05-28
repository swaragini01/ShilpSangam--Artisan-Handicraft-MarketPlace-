import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore.js";
import { apiRequest } from "../lib/api.js";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "buyer" });
  const [status, setStatus] = useState("");
  const login = useAuthStore((state) => state.login);
  const registerLocal = useAuthStore((state) => state.register);
  const navigate = useNavigate();

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setStatus("Creating account...");
    try {
      const data = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(form)
      });
      login({ ...data.user, token: data.token, kycStatus: form.role === "artisan" ? "incomplete" : "not-required" });
    } catch (error) {
      if (error.message?.toLowerCase().includes("email already")) {
        setStatus("Email already exists");
        return;
      }
      try {
        const account = registerLocal(form);
        login(account);
      } catch (localError) {
        setStatus(localError.message || error.message || "Email already exists");
        return;
      }
    }
    navigate(form.role === "artisan" ? "/kyc" : "/login");
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">Join the marketplace</span>
        <h1>Create your account</h1>
        <div className="role-select">
          <button type="button" className={form.role === "buyer" ? "role-active" : ""} onClick={() => update("role", "buyer")}>Buyer</button>
          <button type="button" className={form.role === "artisan" ? "role-active" : ""} onClick={() => update("role", "artisan")}>Artisan</button>
        </div>
        <label>Full Name<input required value={form.name} onChange={(event) => update("name", event.target.value)} /></label>
        <label>Email<input required type="email" value={form.email} onChange={(event) => update("email", event.target.value)} /></label>
        <label>Password<input required type="password" minLength="6" value={form.password} onChange={(event) => update("password", event.target.value)} /></label>
        <button className="primary-button w-full justify-center">Register</button>
        {status && <p className="text-center text-xs text-smoke">{status}</p>}
        <p className="text-center text-sm text-smoke">Already registered? <Link to="/login" className="text-terracotta">Login</Link></p>
      </form>
    </section>
  );
}
