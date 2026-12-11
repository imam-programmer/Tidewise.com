"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Input({ label, id, type = "text", error, ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-deep">
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          name={id}
          type={isPassword && show ? "text" : type}
          aria-invalid={!!error}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-deep outline-none transition placeholder:text-slate-400 focus:ring-2 ${
            error
              ? "border-rose-brand focus:ring-rose-brand/30"
              : "border-slate-300 focus:border-teal-brand focus:ring-teal-brand/30"
          } ${isPassword ? "pr-12" : ""}`}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-deep"
          >
            {show ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-1.5 text-sm text-rose-brand">
          {error}
        </p>
      )}
    </div>
  );
}