import loginImg from "@/assets/images/login-img.png";
import Header from "@/components/layout/Header"
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
      <div className="py-24 px-44 bg-gray-100">
        <div className="flex lg:flex-row lg:p-16 md:p-12 p-8 gap-28 bg-root-gray-200 rounded-2xl border border-root-gray-400">
          <div className="pl-12">
            <img
              src={loginImg}
              alt="Auth illustration"
              className="w-full"
            />
          </div>
          <div className="w-full md:w-1/2">{children}</div>
        </div>
      </div>
  );
}
