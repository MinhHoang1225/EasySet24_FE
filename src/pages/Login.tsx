import AuthForm from "@/components/layout/AuthForm";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { login } from "@/services/auth";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { UserRole } from "@/constants/role";

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState("");

  const onSubmit = async (data: z.infer<typeof loginSchema>) => {
    try {
      setLoading(true);
      setGeneralError("");

      const res = await login(data);
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));

      if (res.user.role === UserRole.ADMIN) {
        navigate("/admin/dashboard");
      } else if (res.user.role === UserRole.USER) {
        navigate("/user/home");
      } else {
        navigate("/");
      }
    } catch (error: any) {
      setGeneralError(error?.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      form={form}
      onSubmit={onSubmit}
      loading={loading}
      generalError={generalError}
    />
  );
}
