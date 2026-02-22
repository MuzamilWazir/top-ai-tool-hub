"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function ResetPasswordPage({
  className,
  searchParams,
  params: propParams,
  ...props
}) {
  const { token } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user/auth/reset-password/${token}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Link may be expired.");

      setSuccess(true);
      setTimeout(() => router.push("/login"), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0E1A] p-4">
      <div
        className={cn("flex flex-col gap-6 w-full max-w-4xl", className)}
        {...props}
      >
        <Card className="overflow-hidden p-0 border-[#3B82F6]/30 bg-[#111827]">
          <CardContent className="grid p-0 md:grid-cols-2">
            <form className="p-6 md:p-8" onSubmit={handleSubmit}>
              <FieldGroup className="space-y-6">
                <div className="flex flex-col items-center gap-2 text-center">
                  <h1 className="text-2xl font-bold text-white">
                    Set New Password
                  </h1>
                  <p className="text-gray-400 text-sm">
                    Enter your new secure password below.
                  </p>
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-2 rounded-md text-sm text-center animate-in fade-in zoom-in duration-200">
                    {error}
                  </div>
                )}

                {success && (
                  <div className="bg-green-500/10 border border-green-500/50 text-green-500 px-4 py-2 rounded-md text-sm text-center animate-in fade-in zoom-in duration-200">
                    Success! Redirecting to login...
                  </div>
                )}

                <Field>
                  <FieldLabel htmlFor="password" className="text-white">
                    New Password
                  </FieldLabel>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#3B82F6] transition-colors"
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="confirmPassword" className="text-white">
                    Confirm Password
                  </FieldLabel>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    required
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#3B82F6] transition-colors"
                  />
                </Field>

                <Field>
                  <Button
                    type="submit"
                    className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold transition-all"
                    disabled={loading || success}
                  >
                    {loading ? "Updating..." : "Update Password"}
                  </Button>
                </Field>

                <FieldDescription className="text-center text-gray-400">
                  <Link
                    href="/login"
                    className="font-bold text-[#3B82F6] underline transition-all duration-300 hover:text-white! inline-block"
                  >
                    Back to login
                  </Link>
                </FieldDescription>
              </FieldGroup>
            </form>

            <div className="bg-gray-800/50 relative hidden md:flex items-center justify-center border-l border-[#3B82F6]/20">
              <img
                src="/login.png"
                alt="Reset Graphic"
                className="h-72 w-72 object-contain dark:brightness-[0.8]"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
