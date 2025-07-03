import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import loginImg from "@/assets/images/login-img.png";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { login } from "@/services/auth";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { UserRole } from "@/constants/role";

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
  const [success, setSuccess] = useState(false);


  const onSubmit = async (data: FormValues) => {
  try {
    setLoading(true);
    setGeneralError("");

    const res = await login(data);

    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));
    setSuccess(true); 

    setTimeout(() => {
      if (res.user.role === UserRole.ADMIN) {
        navigate("/admin/dashboard");
      } else if (res.user.role === UserRole.USER) {
        navigate("/user/home");
      } else {
        navigate("/");
      }
    }, 2000);
  } catch (error: any) {
    setGeneralError(error?.response?.data?.message || "Email or password invalid");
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

            <div className="  lg:w-[500px] space-y-16">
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
                      <Input placeholder="Enter your email" type="email" {...field} className="w-400 p-24" />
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
                      <Input placeholder="******" type="password" {...field} className="w-400 p-24"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-between text-sm text-gray-500 w-400">
                <FormLabel className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-700">
                  <div><Input type="checkbox" className="accent-blue-600 w-24  h-24" /></div>
                  <span >Remember me</span>
                </FormLabel>

                <a href="#" className="hover:underline text-root-primary-500">
                  Forgot Password?
                </a>
              </div>

              <Button type="submit" disabled={loading} className="w-400 p-24">
                {loading ? "Logging in..." : "Login"}
              </Button>

              <p className="text-center text-sm text-black-500 w-400 p-12">
                Don't have an account in EasySet24 {' '}
                <a href="/register" className="text-root-primary-500 hover:underline">
                   Register!
                </a>
              </p>
              {success && (
                <div className="text-green-600 text-sm animate-pulse">
                    Login successful! Redirecting to login page...
                </div>
                )}
            </div>
          </div>
        </div>
      </form>
    </Form>
  );
}
