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

export function AdminLoginForm({ className, searchParams, params, ...props }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/Admin/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Admin login failed");
      }

      const token = data.data.token;
      const decoded = jwtDecode(token);

      if (decoded.role !== "admin") {
        throw new Error("Access denied. Admins only.");
      }

      localStorage.setItem("token", token);

      router.push("/Admin/dashboard");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={cn("flex flex-col gap-6 w-full max-w-4xl mx-auto", className)}
      {...props}
    >
      <Card className="overflow-hidden p-0 border-[#3B82F6]/30 bg-[#111827]">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleAdminLogin}>
            <FieldGroup className="space-y-6">
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold text-white">Admin Login</h1>
                <p className="text-gray-400 text-sm">
                  Authorized personnel only
                </p>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-2 rounded-md text-sm text-center animate-in fade-in zoom-in duration-200">
                  {error}
                </div>
              )}

              <Field>
                <FieldLabel className="text-white">Email Address</FieldLabel>
                <Input
                  name="email"
                  type="email"
                  placeholder="admin@example.com"
                  required
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#3B82F6]"
                />
              </Field>

              <Field>
                <div className="flex items-center justify-between">
                  <FieldLabel className="text-white">Password</FieldLabel>
                </div>
                <Input
                  name="password"
                  type="password"
                  required
                  className="bg-gray-800 border-gray-700 text-white focus:border-[#3B82F6]"
                />
              </Field>

              <Field>
                <Button
                  type="submit"
                  className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-all duration-200"
                  disabled={loading}
                >
                  {loading ? "Verifying..." : "Login as Admin"}
                </Button>
              </Field>

              <FieldDescription className="text-center text-xs text-gray-500 italic">
                Admin accounts are created by system administrators only.
              </FieldDescription>
            </FieldGroup>
          </form>

          <div className="bg-gray-800/50 relative hidden md:flex items-center justify-center border-l border-[#3B82F6]/20">
            <img
              src="/Login.svg"
              alt="Admin login"
              className="h-72 w-72 object-contain dark:brightness-[0.8]"
            />

            <div className="absolute top-4 right-4 px-2 py-1 rounded bg-red-500/20 border border-red-500/50 text-red-400 text-[10px] uppercase tracking-widest font-bold">
              Secure Shield
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
