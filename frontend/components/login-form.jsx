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
import { jwtDecode } from "jwt-decode";
import Link from "next/link";

export function LoginForm({ className, ...props }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleManualLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Login failed");

      localStorage.setItem("token", data.data.token);

      const decoded = jwtDecode(data.data.token);

      if (decoded.role === "admin") {
        router.push("/login");
        setError("Admin Cannot Login here");
      } else {
        router.push("/");
      }

      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0 border-[#3B82F6]/30 bg-[#111827]">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleManualLogin}>
            <FieldGroup className="space-y-1">
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold text-white">Welcome back</h1>
                <p className="text-gray-400 text-sm">Login to your account</p>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-2 rounded-md text-sm text-center">
                  {error}
                </div>
              )}

              <Field>
                <FieldLabel htmlFor="email" className="text-white">
                  Email
                </FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel
                    htmlFor="password"
                    name="password"
                    className="text-white"
                  >
                    Password
                  </FieldLabel>
                  <Link
                    href="/forgetpassword"
                    className="ml-auto text-sm underline text-[#3B82F6] hover:text-blue-400"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  name="password"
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
                  {loading ? "Logging in..." : "Login"}
                </Button>
              </Field>

              <FieldDescription className="text-center text-gray-400">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="font-bold text-[#3B82F6] underline hover:text-blue-100!"
                >
                  Sign up
                </Link>
              </FieldDescription>
            </FieldGroup>
          </form>
          <div className="bg-gray-800/50 relative hidden md:flex items-center justify-center border-l border-[#3B82F6]/20">
            <img
              src="/Login.svg"
              alt="Login graphic"
              className=" object-contain dark:brightness-[0.8] "
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
