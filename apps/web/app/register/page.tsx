"use client";

import { isAxiosError } from "axios";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Button } from "@tech-debt-radar/ui";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      await api.post("/auth/register", { email, password, name });
      router.push("/login");
    } catch (err) {
      if (isAxiosError<{ message?: string }>(err)) {
        setError(err.response?.data?.message || "Registration failed");
        return;
      }

      setError("Registration failed");
    }
  }

  return (
    <div className="min-h-screen px-6 py-10">
      <div className="app-shell grid min-h-[calc(100vh-5rem)] place-items-center">
        <form onSubmit={handleSubmit} className="glass-panel w-full max-w-md p-8 md:p-10">
          <span className="eyebrow mb-5">Get Started</span>
          <h1 className="text-3xl font-semibold tracking-tight">Create your workspace</h1>
          <p className="mt-3 text-sm text-[color:var(--muted-foreground)]">
            Start tracking engineering drag with a calmer, more visible workflow.
          </p>

          {error && (
            <p className="mt-6 rounded-2xl bg-[color:var(--danger-foreground)] px-4 py-3 text-sm text-[color:var(--danger)]">
              {error}
            </p>
          )}

          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                autoComplete="name"
                placeholder="Ada Lovelace"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Password</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                autoComplete="new-password"
                placeholder="Create a strong password"
                required
              />
            </div>
          </div>

          <Button type="submit" className="mt-6 w-full">
            Create account
          </Button>

          <p className="mt-4 text-center text-sm text-[color:var(--muted-foreground)]">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-[color:var(--primary)]">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}