import loginImg from "@/assets/images/login-img.png";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-gray-100">
      <div className="py-24 px-44 ">
        <div className="flex lg:flex-row lg:p-16 md:p-12 p-8 gap-28 bg-gray-200 rounded-xl border border-gray-400">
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
    </div>
  );
}
