"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { registerSchema } from "../validations/register.schema";
import { UserRole } from "../types/user.types";

const fields = [
  ["name", "Full name", "text", "name"],
  ["email", "Email address", "email", "email"],
  ["password", "Password", "password", "new-password"],
  ["confirm", "Confirm password", "password", "new-password"],
] as const;

export default function RegisterForm() {
  const [visible, setVisible] = useState<Record<string, boolean>>({});
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    const parsed = registerSchema.safeParse(Object.fromEntries(form));
    if (!parsed.success) return setError(parsed.error.issues[0].message);
    if (parsed.data.password !== form.get("confirm"))
      return setError("Passwords do not match.");
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (response.status === 201) setCreated(true);
      else if (response.status === 409)
        setError("This email is already registered. Sign in instead.");
      else setError("Could not create your account. Please try again later.");
    } catch {
      setError(
        "Could not reach JobSphere. Check your connection and try again.",
      );
    } finally {
      setPending(false);
    }
  }

  if (created)
    return (
      <div
        role="status"
        className="mt-8 rounded-xl bg-indigo-50 p-6 text-slate-900"
      >
        <p className="mb-3 font-semibold">Your account is ready.</p>
        <Link className="text-indigo-700 underline" href="/login">
          Sign in to your dashboard
        </Link>
      </div>
    );

  return (
    <form
      method="post"
      onSubmit={submit}
      className="mt-7 space-y-5 text-slate-900"
    >
      <fieldset disabled={pending} className="space-y-5">
        <legend className="mb-2 text-sm font-medium">Account type</legend>
        <div className="grid grid-cols-2 gap-3">
          {[UserRole.JOB_SEEKER, UserRole.EMPLOYER].map((role) => (
            <label
              key={role}
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 p-3 text-sm has-checked:border-indigo-600 has-checked:bg-indigo-50"
            >
              <input
                type="radio"
                name="role"
                value={role}
                defaultChecked={role === UserRole.JOB_SEEKER}
                className="accent-indigo-600"
              />
              {role === UserRole.JOB_SEEKER ? "Job seeker" : "Employer"}
            </label>
          ))}
        </div>
        {fields.map(([name, label, type, autoComplete]) => (
          <div key={name}>
            <label htmlFor={name} className="mb-2 block text-sm font-medium">
              {label}
            </label>
            <div className="relative">
              <input
                id={name}
                name={name}
                autoComplete={autoComplete}
                required
                type={visible[name] ? "text" : type}
                minLength={type === "password" ? 8 : undefined}
                placeholder={
                  name === "password" ? "At least 8 characters" : undefined
                }
                className="w-full rounded-xl border border-gray-300 py-3 pl-4 pr-12 focus:outline-indigo-600"
              />
              {type === "password" && (
                <button
                  type="button"
                  aria-label={
                    (visible[name] ? "Hide " : "Show ") + label.toLowerCase()
                  }
                  onClick={() =>
                    setVisible((prev) => ({ ...prev, [name]: !prev[name] }))
                  }
                  className="absolute inset-y-0 right-4 text-gray-500"
                >
                  {visible[name] ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              )}
            </div>
          </div>
        ))}
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" required className="accent-indigo-600" />I
          agree to the Terms of Service and Privacy Policy
        </label>
      </fieldset>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-[#6544d8] py-4 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {pending ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
