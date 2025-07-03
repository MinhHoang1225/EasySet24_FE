import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import loginImg from "@/assets/images/login-img.png";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { login } from "@/services/api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const formSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export default function LoginForm() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState("");

  const onSubmit = async (data: FormValues) => {
    try {
      setLoading(true);
      setGeneralError("");

      const res = await login(data);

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
      setGeneralError(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="my-104 mx-180 p-12 rounded-xl bg-gray-200 border-2 space-y-6 ">
          <div className="flex flex-col lg:flex-row justify-center items-center gap-20 p-32">
            <div className="w-full lg:w-1/2 flex justify-center">
              <img
                src={loginImg}
                alt="Login illustration"
                className="w-400 max-w-400 py-32"
              />
            </div>

            <div className=" w-full lg:w-[500px] space-y-16">
              <h1 className="text-3xl font-bold">Login</h1>
              <p className="text-sm text-gray-500">
                Login to access your Easyset24 account
              </p>

              {generalError && (
                <div className="text-red-500 text-sm">{generalError}</div>
              )}

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your email" type="email" {...field} className="w-400 p-12" />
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
                      <Input placeholder="******" type="password" {...field} className="w-400 p-12"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-between text-sm text-gray-500 w-400 p-12">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-blue-600" />
                  Remember me
                </label>
                <a href="#" className="hover:underline text-primary-500">
                  Forgot Password?
                </a>
              </div>

              <Button type="submit" disabled={loading} className="w-400 p-12">
                {loading ? "Logging in..." : "Login"}
              </Button>

              <p className="text-center text-sm text-black-500 w-400 p-12">
                Don't have an account in <span className="font-semibold">EasySet24</span>?{" "}
                <a href="#" className="text-primany-500 hover:underline">
                  Register!
                </a>
              </p>
            </div>
          </div>
        </div>
      </form>
    </Form>
  );
}
