"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

import Input from "@/components/ui/Input";
import AuthShell from "@/components/public_view/AuthShell";

export default function SignupPage() {
  const { user, loading, signup } = useAuth();
  const router = useRouter();
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!loading && user) router.replace("/dashboard");
  }, [user, loading, router]);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name").trim();
    const email = form.get("email").trim();
    const password = form.get("password");
    const confirm = form.get("confirm");

    const next = {};
    if (name.length < 2) next.name = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address.";
    if (password.length < 6) next.password = "Use at least 6 characters.";
    if (confirm !== password) next.confirm = "Passwords do not match.";
    if (Object.keys(next).length) return setErrors(next);

    const res = signup(name, email, password);
    if (!res.ok) return setErrors({ form: res.error });

    router.push("/dashboard");
  };

  if (loading || user) return null;

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start free. No credit card needed."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-teal-brand hover:underline">
            Sign in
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

        <Input id="name" label="Full name" placeholder="Your name" autoComplete="name" error={errors.name} />
        <Input id="email" label="Email address" type="email" placeholder="you@example.com" autoComplete="email" error={errors.email} />
        <Input id="password" label="Password" type="password" placeholder="Create a password" autoComplete="new-password" error={errors.password} />
        <Input id="confirm" label="Confirm password" type="password" placeholder="Repeat your password" autoComplete="new-password" error={errors.confirm} />

        <button
          type="submit"
          className="w-full rounded-xl bg-teal-brand px-5 py-3 font-semibold text-white transition hover:brightness-110"
        >
          Create account
        </button>
      </form>
    </AuthShell>
  );
}