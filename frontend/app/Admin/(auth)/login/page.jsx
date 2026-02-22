import { AdminLoginForm } from "@/components/Admin-login-form";
import React from "react";

const page = () => {
  return (
    <div className="flex min-h-svh bg-[#0A0E1A] flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <AdminLoginForm />
      </div>
    </div>
  );
};

export default page;
