// src/pages/auth/LoginPage.tsx

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuthStore } from "../../app/store/auth.store";
import { loginApi } from "../../features/auth/api/auth.api";
import { setAuthToken } from "../../features/auth/utils/tokenStorage";

import AuthLayout from "../../layouts/AuthLayout";

export default function LoginPage() {
  const bootstrapAuth = useAuthStore((s) => s.bootstrapAuth);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Sau này thay bằng mutation / react-query
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const res = await loginApi({ email, password });

      const token = res.data.token;

      setAuthToken(token);

      await bootstrapAuth();

      navigate("/");
    } catch (error: any) {
      setError(error?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      description="Login to your student account to book lessons with our tutors."
    >
      {error && (
        <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Email
          </label>

          <input
            id="email"
            type="email"
            placeholder="student@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-violet-100 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:ring-4 focus:ring-violet-200/50"
            required
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Password
          </label>

          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-violet-100 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:ring-4 focus:ring-violet-200/50"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-2xl bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200/70 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="font-medium text-violet-600 transition hover:text-violet-500"
        >
          Create account
        </Link>
      </p>
    </AuthLayout>
  );
}
