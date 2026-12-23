"use client";
import {  useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Input from "@/components/ui/Input";
import AuthShell from "@/components/public_view/AuthShell";

export default function LoginPage() {

  const router = useRouter();
  const [errors, setErrors] = useState({});




 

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
      <form  noValidate className="space-y-5">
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
      </form>
    </AuthShell>
  );
}