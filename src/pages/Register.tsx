    import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    } from "@/components/ui/form";
    import { Input } from "@/components/ui/input";
    import { Button } from "@/components/ui/button";
    import loginImg from "@/assets/images/login-img.png";

    import { useForm } from "react-hook-form";
    import { z } from "zod";
    import { zodResolver } from "@hookform/resolvers/zod";

    import { register } from "@/services/auth";
    import { useNavigate } from "react-router-dom";
    import { useState } from "react";

    const formSchema = z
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

    type FormValues = z.infer<typeof formSchema>;

    export default function RegisterForm() {
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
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
    const [success, setSuccess] = useState(false);

    const onSubmit = async (data: FormValues) => {
    try {
        setLoading(true);
        setGeneralError("");

        const payload = {
        name: `${data.lastName} ${data.firstName}`,
        email: data.email,
        password: data.password,
        };

        await register(payload);

        setSuccess(true); 

        setTimeout(() => {
        navigate("/login");
        }, 2000);
    } catch (error: any) {
        setGeneralError(error?.response?.data?.message || "Registration failed");
    } finally {
        setLoading(false);
    }
    };
    return (
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="my-104 mx-180 p-12 rounded-xl bg-gray-200 border-2 space-y-6">
            <div className="flex flex-col lg:flex-row justify-center items-center gap-20 p-32">
                <div className="w-full lg:w-1/2 flex justify-center">
                <img
                    src={loginImg}
                    alt="Register illustration"
                    className="w-400 max-w-400 py-32"
                />
                </div>

                <div className="lg:w-[500px] space-y-16">
                <h1 className="text-3xl font-bold">Register</h1>

                {generalError && (
                    <div className="text-red-500 text-sm">{generalError}</div>
                )}
                <div className="flex gap-x-40 content-center items-center">
                    <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                        <FormItem className="w-180">
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                            <Input placeholder="Enter your first name" {...field} className="p-24" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                        <FormItem className="w-180">
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                            <Input placeholder="Enter your last name" {...field} className="p-24" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    </div>

                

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
                        <Input placeholder="******" type="password" {...field} className="w-400 p-24" />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Confirm Password</FormLabel>
                        <FormControl>
                            <Input
                            placeholder="******"
                            type="password"
                            {...field}
                            className="w-400 p-24"
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />

                <div className="flex justify-between text-sm text-gray-500 w-400">
                    <FormLabel className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-700">
                    <div><Input type="checkbox" className="accent-blue-600 w-24  h-24" /></div>
                    <span >I agree to all the Terms and Privacy Policies</span>
                    </FormLabel>

                </div>
                <Button type="submit" disabled={loading} className="w-400 p-24">
                    {loading ? "Registering..." : "Register"}
                </Button>

                <p className="text-center text-sm text-black-500 w-400 p-12">
                    Already have an account?{" "}
                    <a href="/login" className="text-root-primary-500 hover:underline">
                    Login!
                    </a>
                </p>
                {success && (
                    <div className="text-green-600 text-sm animate-pulse">
                        Registration successful! Redirecting to login...
                    </div>
                    )}

                </div>
            </div>
            </div>
        </form>
        </Form>
    );
    }
