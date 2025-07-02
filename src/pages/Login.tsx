import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import axios from "axios";
import loginImg from '../assets/images/login-img.png';
import { useNavigate } from "react-router-dom";

import {login} from '@/services/api'

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {};

    if (!email.trim()) newErrors.email = "Email is required";
    if (!password.trim()) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      const res = await login({ email, password });

      localStorage.setItem("token", res.token);
      localStorage.setItem("role", res.user.role);

      if (res.user.role === "admin") {
        navigate("/admin/dashboard");
        } else if (res.user.role === "user") {
          navigate("/user/home");
        } else {
          navigate("/");
      } 

    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || "Login failed";
        setErrors({ general: message });
      } else {
        setErrors({ general: "Something went wrong" });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="my-10 mx-4 md:my-[100px] md:mx-[180px] p-6 md:p-8 rounded-xl bg-gray-200 border-2 space-y-4">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-10 lg:gap-[70px] py-10 md:p-[70px]">
          
          <div className="w-full lg:w-1/2 flex justify-center">
            <img src={loginImg} alt="Login illustration" className="w-[80%] max-w-[400px]" />
          </div>

          <div className="pt-6 lg:pt-[70px] w-full lg:w-[500px] space-y-6">
            <h1 className="text-2xl md:text-[30px] font-bold">Login</h1>
            <p className="text-sm text-gray-500">
              Login to access your Easyset24 account
            </p>

            {errors.general && (
              <div className="text-red-500 text-sm">{errors.general}</div>
            )}

            <Input
              label="Email"
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />

            <Input
              label="Password"
              id="password"
              type="password"
              placeholder="******"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />

            <div className="flex justify-between text-sm text-gray-500">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>
              <a href="#" className="hover:underline text-blue-500">Forgot Password?</a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:bg-gray-400"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <p className="text-center text-xs text-gray-500">
              Don't have an account in <span className="font-semibold">EasySet24</span> yet?{" "}
              <a href="#" className="text-blue-500 hover:underline">Register !</a>
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
