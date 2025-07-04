import AuthForm from "@/components/layout/AuthForm";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { register as registerApi } from "@/services/auth";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const registerSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function RegisterPage() {
  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState("");

  const onSubmit = async (data: z.infer<typeof registerSchema>) => {
    try {
      setLoading(true);
      setGeneralError("");

      const payload = {
        name: `${data.lastName} ${data.firstName}`,
        email: data.email,
        password: data.password,
      };

      await registerApi(payload);
      navigate("/login");
    } catch (error: any) {
      setGeneralError(error?.response?.data?.message || "Registration failed");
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
      isRegister
    />
  );
}
