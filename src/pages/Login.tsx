import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const ok = login(studentId, password);
    if (ok) {
      navigate("/dashboard");
    } else {
      setError("Invalid student ID or password");
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "var(--purple-dark)" }}
    >
      <div
        className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl"
        style={{ boxShadow: "0 25px 50px rgba(0,0,0,0.35)" }}
      >
        <div className="flex flex-col items-center mb-7">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
            style={{ backgroundColor: "var(--purple-mid)" }}
          >
            <img src="/logo.png" alt="IAA Logo" className="w-10 h-10 object-contain" />
          </div>
          <h1 className="text-xl font-bold" style={{ color: "var(--text-dark)" }}>
            Student Portal
          </h1>
          <p className="text-xs mt-1 text-center" style={{ color: "var(--text-light)" }}>
            Sign in to access your results
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold" style={{ color: "var(--text-mid)" }}>
              Student ID
            </label>
            <input
              type="text"
              value={studentId}
              onChange={(e) => { setStudentId(e.target.value); setError(""); }}
              placeholder="BCS-02-0109-2025"
              required
              className="w-full px-3.5 py-2.5 rounded-lg text-sm outline-none transition-shadow focus:ring-2"
              style={{
                backgroundColor: "var(--bg-grey)",
                border: "1.5px solid var(--purple-vlight)",
                color: "var(--text-dark)",
              }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold" style={{ color: "var(--text-mid)" }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              placeholder="••••••••"
              required
              className="w-full px-3.5 py-2.5 rounded-lg text-sm outline-none transition-shadow focus:ring-2"
              style={{
                backgroundColor: "var(--bg-grey)",
                border: "1.5px solid var(--purple-vlight)",
                color: "var(--text-dark)",
              }}
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-center py-2 px-3 rounded-lg bg-red-50 text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg text-white text-sm font-semibold mt-1 transition-colors duration-150 hover:opacity-90 active:scale-[0.98]"
            style={{ backgroundColor: "var(--purple-mid)" }}
          >
            Sign In
          </button>
        </form>

        <div className="mt-5 text-center">
          <button
            type="button"
            className="text-xs font-medium transition-colors"
            style={{ color: "var(--cyan)" }}
          >
            Forgot your password?
          </button>
        </div>
      </div>
    </div>
  );
}
