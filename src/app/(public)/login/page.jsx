// app/(public)/login/page.jsx
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

import Input from "@/components/ui/Input";
import AuthShell from "@/components/public_view/AuthShell";

export default function LoginPage() {
  const { user, loading, login } = useAuth();
  const router = useRouter();
  const [errors, setErrors] = useState({});

  // Already login thakle dashboard-e pathao
  useEffect(() => {
    if (!loading && user) router.replace("/dashboard");
  }, [user, loading, router]);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = form.get("email").trim();
    const password = form.get("password");

    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address.";
    if (!password) next.password = "Password is required.";
    if (Object.keys(next).length) return setErrors(next);

    const res = login(email, password);
    if (!res.ok) return setErrors({ form: res.error });

    router.push("/dashboard");
  };

  if (loading || user) return null;

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your workspace"
      footer={
        <>
          Do not have an account?{" "}
          <Link href="/signup" className="font-semibold text-teal-brand hover:underline">
            Sign up
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {errors.form && (
          <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-brand">
            {errors.form}
          </p>
        )}

        <Input
          id="email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email}
        />
        <Input
          id="password"
          label="Password"
          type="password"
          placeholder="Your password"
          autoComplete="current-password"
          error={errors.password}
        />

        <button
          type="submit"
          className="w-full rounded-xl bg-teal-brand px-5 py-3 font-semibold text-white transition hover:brightness-110"
        >
          Sign in
        </button>

        {/* Demo account */}
        <div className="rounded-xl bg-soft px-4 py-3 text-sm text-slate-600">
          <p className="font-semibold text-deep">Demo account</p>
          <p>demo@tidewise.app / 123456</p>
        </div>
      </form>
    </AuthShell>
  );
}