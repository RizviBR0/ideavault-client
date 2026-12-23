"use client";
import { Form, TextField, Label, Input, FieldError } from "@heroui/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import {
  FiMail,
  FiLock,
  FiUser,
  FiImage,
  FiEye,
  FiEyeOff,
  FiArrowRight,
} from "react-icons/fi";
import { authClient } from "@/lib/auth-client";

const validateEmail = (value) => {
  if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
    return "Please enter a valid email address";
  }
  return null;
};
const validatePassword = (value) => {
  if (value.length < 6) {
    return "Password must be at least 6 characters";
  }
  if (!/[A-Z]/.test(value)) {
    return "Password must contain at least one uppercase letter";
  }
  if (!/[a-z]/.test(value)) {
    return "Password must contain at least one lowercase letter";
  }
  return null;
};

function Field({
  icon: Icon,
  label,
  name,
  type = "text",
  hint,
  validate,
  autoComplete,
  placeholder,
}) {
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  return (
    <TextField
      name={name}
      type={visible ? "text" : type}
      isRequired={name !== "image"}
      validate={validate}
      autoComplete={autoComplete}
      className="flex flex-col gap-1.5"
    >
      <Label className="text-sm font-bold text-inherit">{label}</Label>
      <div className="relative flex items-center rounded-2xl bg-[#f2f4fb] dark:bg-[#17192e] focus-within:ring-2 focus-within:ring-violet-400">
        <Icon
          aria-hidden
          className="absolute left-4 text-indigo-500 dark:text-indigo-300 pointer-events-none"
        />
        <Input
          placeholder={placeholder}
          className="w-full h-12 pl-11 pr-12 bg-transparent shadow-none border-none rounded-2xl text-inherit font-medium text-base sm:text-sm placeholder:text-slate-500 dark:placeholder:text-slate-400"
        />
        {password && (
          <button
            type="button"
            className="absolute right-0 p-4 cursor-pointer"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible(!visible)}
          >
            {visible ? <FiEyeOff /> : <FiEye />}
          </button>
        )}
      </div>
      {hint && <p className="text-xs">{hint}</p>}
      <FieldError className="text-xs font-semibold text-rose-700 dark:text-rose-300" />
    </TextField>
  );
}

export default function AuthForm({ signup = false, art, destination }) {
  const router = useRouter();
  const next =
    typeof destination === "string" &&
    /^\/(add-idea|my-ideas|my-interactions|ideas\/[a-f0-9]{24})$/i.test(
      destination,
    )
      ? destination
      : "/";
  const suffix = next === "/" ? "" : "?next=" + encodeURIComponent(next);
  const [pending, setPending] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const { email, password, name, image } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
    setPending(true);
    try {
      const { data, error } = signup
        ? await authClient.signUp.email({ email, password, name, image })
        : await authClient.signIn.email({ email, password });
      if (error)
        toast.error(
          error.message || "Please check your details and try again.",
        );
      else if (data) router.push(next);
    } catch {
      toast.error("Couldn’t connect. Please try again.");
    } finally {
      setPending(false);
    }
  }
  return (
    <main className={signup ? "vault auth signup" : "vault auth"}>
      <div className="mx-auto w-full max-w-[1140px] grid items-center justify-items-center md:grid-cols-[1fr_minmax(400px,44%)] gap-3 lg:gap-16">
        <Image
          src={art}
          alt=""
          loading="eager"
          sizes="(min-width: 768px) 50vw, 160px"
          className="w-36 md:w-full"
        />
        <section className="paper w-full max-w-[470px] px-5 py-7 sm:p-9">
          <h1 className="text-[clamp(1.8rem,4vw,2.35rem)]">
            {signup ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-2 mb-6 text-sm">
            {signup
              ? "Share your first idea and meet other builders."
              : next === "/add-idea"
                ? "Log in to share your idea."
                : "Log in to continue to IdeaVault."}
          </p>
          <Form onSubmit={submit} className="flex flex-col gap-4">
            {signup && (
              <Field
                name="name"
                icon={FiUser}
                label="Full name"
                placeholder="Your name"
                autoComplete="name"
              />
            )}
            <Field
              name="email"
              icon={FiMail}
              label="Email address"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              validate={validateEmail}
            />
            {signup && (
              <Field
                name="image"
                icon={FiImage}
                label="Photo URL (optional)"
                type="url"
                placeholder="https://…"
              />
            )}
            <Field
              name="password"
              icon={FiLock}
              label="Password"
              type="password"
              placeholder={signup ? "Create a password" : "Enter your password"}
              autoComplete={signup ? "new-password" : "current-password"}
              hint={
                signup
                  ? "Use 6 or more characters with uppercase and lowercase letters."
                  : null
              }
              validate={signup ? validatePassword : undefined}
            />
            <button
              type="submit"
              disabled={pending}
              className="ink-button justify-center mt-1 disabled:opacity-60"
            >
              {pending ? "Please wait…" : signup ? "Create account" : "Log in"}
              <FiArrowRight />
            </button>
          </Form>
          <button
            type="button"
            onClick={() =>
              authClient.signIn.social({
                provider: "google",
                callbackURL: next,
              })
            }
            className="flex items-center justify-center gap-3 mt-3 w-full rounded-full bg-indigo-50 hover:bg-indigo-100 dark:bg-white/10 dark:hover:bg-white/15 cursor-pointer h-12 font-bold text-sm"
          >
            <FcGoogle size={21} />
            Continue with Google
          </button>
          <p className="mt-6 text-center text-sm">
            {signup ? "Already have an account?" : "New to IdeaVault?"}{" "}
            <Link
              href={(signup ? "/login" : "/signup") + suffix}
              className="font-extrabold text-indigo-700 dark:text-indigo-300 hover:underline"
            >
              {signup ? "Log in" : "Sign up"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
