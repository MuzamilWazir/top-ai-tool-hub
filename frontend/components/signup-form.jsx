"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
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

export function SignupForm({ className, ...props }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleManualSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirm-password");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: formData.get("name"),
            email: formData.get("email"),
            password: password,
            role: "user",
          }),
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Signup failed");

      router.push("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-3", className)} {...props}>
      <Card className="overflow-hidden p-0 border-[#3B82F6]/30 bg-[#111827]">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleManualSignup}>
            <FieldGroup className="">
              <div className="flex flex-col items-center gap-0 text-center">
                <h1 className="text-2xl font-bold text-white">
                  Create an account
                </h1>
                <p className="text-gray-400 text-sm">
                  Enter your information below to create your account
                </p>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-1 rounded-md text-sm text-center">
                  {error}
                </div>
              )}

              <Field>
                <FieldLabel htmlFor="name" className="text-white">
                  Full Name
                </FieldLabel>
                <Input
                  name="name"
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="email" className="text-white">
                  Email
                </FieldLabel>
                <Input
                  name="email"
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
              </Field>

              <Field>
                <FieldLabel
                  htmlFor="password"
                  name="password"
                  className="text-white"
                >
                  Password
                </FieldLabel>
                <Input
                  name="password"
                  id="password"
                  type="password"
                  required
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </Field>

              <Field>
                <FieldLabel
                  htmlFor="confirm-password"
                  name="confirm-password"
                  className="text-white"
                >
                  Confirm Password
                </FieldLabel>
                <Input
                  name="confirm-password"
                  id="confirm-password"
                  type="password"
                  required
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </Field>

              <Field>
                <Button
                  type="submit"
                  className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white"
                  disabled={loading}
                >
                  {loading ? "Creating Account..." : "Create Account"}
                </Button>
              </Field>

              <FieldDescription className="text-center text-gray-400">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-bold text-[#3B82F6] underline hover:text-blue-100!"
                >
                  Sign in
                </Link>
              </FieldDescription>
            </FieldGroup>
          </form>
          <div className="bg-gray-800/50 relative hidden md:flex items-center justify-center border-l border-[#3B82F6]/20">
            <img
              src="/register.svg"
              alt="Signup graphic"
              className=" object-contain "
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
