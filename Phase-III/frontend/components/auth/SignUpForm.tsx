"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { isValidEmail, isValidPassword } from "@/lib/utils";

interface SignUpFormData {
  email: string;
  password: string;
  confirmPassword: string;
}

export function SignUpForm() {
  const { signUp, isLoading, error, clearError } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignUpFormData>({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (data: SignUpFormData) => {
    setSubmitError(null);
    clearError();
    try {
      await signUp(data.email, data.password);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Sign up failed";
      setSubmitError(message);
    }
  };

  const displayError = submitError || error;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {displayError && (
        <div className="flex items-start gap-2 p-3 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400 rounded-xl border border-red-200/60 dark:border-red-800/40">
          <span className="mt-0.5">⚠️</span>
          <span>{displayError}</span>
        </div>
      )}

      <Input
        label="Email address"
        type="email"
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register("email", {
          required: "Email is required",
          validate: (value) =>
            isValidEmail(value) || "Please enter a valid email",
        })}
      />

      <Input
        label="Password"
        type="password"
        placeholder="Create a strong password"
        helperText="At least 8 characters"
        error={errors.password?.message}
        {...register("password", {
          required: "Password is required",
          validate: (value) =>
            isValidPassword(value) || "Password must be at least 8 characters",
        })}
      />

      <Input
        label="Confirm password"
        type="password"
        placeholder="Re-enter your password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword", {
          required: "Please confirm your password",
          validate: (value) =>
            value === password || "Passwords do not match",
        })}
      />

      <Button
        type="submit"
        fullWidth
        isLoading={isLoading}
        className="mt-2 shadow-md hover:shadow-lg transition-all"
      >
        Create Account
      </Button>

      <div className="relative my-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-200 dark:border-zinc-800" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-white dark:bg-zinc-900 px-2 text-zinc-500">
            already registered?
          </span>
        </div>
      </div>

      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        <Link
          href="/auth/signin"
          className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400"
        >
          Sign in to your account →
        </Link>
      </p>
    </form>
  );
}
