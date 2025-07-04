// src/components/auth/AuthLayout.tsx
import loginImg from "@/assets/images/login-img.png";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="my-104 mx-180 p-12 rounded-xl bg-gray-200 border-2 space-y-6">
      <div className="flex flex-col lg:flex-row justify-center items-center gap-20 p-32">
        <div className="lg:w-1/2 flex justify-center">
          <img
            src={loginImg}
            alt="Auth illustration"
            className="w-400 max-w-400 py-32"
          />
        </div>
        <div className="lg:w-500">{children}</div>
      </div>
    </div>
  );
}
