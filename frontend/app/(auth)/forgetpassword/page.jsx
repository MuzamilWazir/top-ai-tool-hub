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
import Link from "next/link";

// We destructure searchParams and params so they don't get passed to the <div>
export default function ForgotPasswordPage({
  className,
  searchParams,
  params,
  ...props
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user/auth/forgot-password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Something went wrong. Please try again."
        );
      }

      setSuccess(true);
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
                    Forgot Password
                  </h1>
                  <p className="text-gray-400 text-sm">
                    Enter your email address and we'll send you a link to reset
                    your password.
                  </p>
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-2 rounded-md text-sm text-center">
                    {error}
                  </div>
                )}

                {success && (
                  <div className="bg-green-500/10 border border-green-500/50 text-green-500 px-4 py-2 rounded-md text-sm text-center">
                    If an account exists, a reset link has been sent to your
                    inbox!
                  </div>
                )}

                <Field>
                  <FieldLabel htmlFor="email" className="text-white">
                    Email Address
                  </FieldLabel>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    required
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                  />
                </Field>

                <Field>
                  <Button
                    type="submit"
                    className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white"
                    disabled={loading || success}
                  >
                    {loading ? "Sending Link..." : "Send Reset Link"}
                  </Button>
                </Field>

                <FieldDescription className="text-center text-gray-400">
                  Remembered your password?{" "}
                  <Link
                    href="/login"
                    className="font-bold text-[#3B82F6] underline hover:text-white!"
                  >
                    Back to login
                  </Link>
                </FieldDescription>
              </FieldGroup>
            </form>

            <div className="bg-gray-800/50 relative hidden md:flex items-center justify-center border-l border-[#3B82F6]/20">
              <img
                src="/Forget_Password.svg"
                alt="Password Reset Graphic"
                className=" object-contain "
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
