// src/components/auth/LoginForm.tsx
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { login } from "@/services/auth";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { UserRole } from "@/constants/role";

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginForm() {
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState("");
  const navigate = useNavigate();
  const onSubmit = async (data: z.infer<typeof loginSchema>) => {
  try {
    setLoading(true);
    setGeneralError("");

    const res = await login(data);
    const user = res.data.user;
    const token = res.data.accessToken;
    

    if (!user || !token) {
      throw new Error("Invalid login response from server");
    }

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    if (user.role === UserRole.ADMIN) {
      navigate("/admin/dashboard");
    } else {
      navigate("/user/home");
    }
  } catch (error: any) {
    console.log("❌ Error:", error);
    setGeneralError(
      error?.response?.data?.message || error?.message || "Invalid credentials"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <h1 className="text-3xl font-bold">Login</h1>
        <p className="text-sm text-gray-500">
          Login to access your EasySet24 account
        </p>

        {generalError && <p className="text-sm text-red-500">{generalError}</p>}

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  {...field}
                  className="w-400 "
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  {...field}
                  className="w-400"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-between items-center text-sm text-gray-500 w-400">
          <label className="flex items-center gap-2">
            <Input type="checkbox" className="w-16 h-16   " />
            Remember me
          </label>
          <a href="#" className="text-blue-500 hover:underline">
            Forgot Password?
          </a>
        </div>

        <Button type="submit" className="w-400" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>

        <p className="text-center text-sm text-black-500 mt-4 w-400">
          Don't have an account?{" "}
          <a href="/register" className="text-root-primary-500 hover:underline">
            Register!
          </a>
        </p>
      </form>
    </Form>
  );
}
