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

type AuthFormProps = {
  form: any;
  onSubmit: (values: any) => void;
  loading: boolean;
  generalError?: string;
  isRegister?: boolean;
};

export default function AuthForm({
  form,
  onSubmit,
  loading,
  generalError,
  isRegister = false,
}: AuthFormProps) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="my-104 mx-180 p-12 rounded-xl bg-gray-200 border-2 space-y-6">
          <div className="flex flex-col lg:flex-row justify-center items-center gap-20 p-32">
            <div className="lg:w-1/2 flex justify-center">
              <img
                src={loginImg}
                alt="Auth illustration"
                className="w-400 max-w-400 py-32"
              />
            </div>

            <div className="lg:w-[500px] space-y-16">
              <h1 className="text-3xl font-bold">
                {isRegister ? "Register" : "Login"}
              </h1>

              <p className="text-sm text-gray-500">
                {isRegister
                  ? "Create your EasySet24 account"
                  : "Login to access your EasySet24 account"}
              </p>

              {generalError && (
                <div className="text-red-500 text-sm">{generalError}</div>
              )}

              {isRegister && (
                <div className="flex gap-x-40">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem className="w-180">
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your first name" {...field} className="p-20" />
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
                          <Input placeholder="Enter your last name" {...field} className="p-20" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your email" type="email" {...field} className="w-400 p-20" />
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
                      <Input placeholder="******" type="password" {...field} className="w-400 p-20" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {isRegister && (
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <Input placeholder="******" type="password" {...field} className="w-400 p-20" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <div className="flex justify-between text-sm text-gray-500 w-400">
                <FormLabel className="flex items-center text-sm font-medium text-gray-700">
                  <Input
                    type="checkbox"
                    className="w-24 h-32 accent-blue-600 m-0 p-0"
                  />
                  <div className="leading-none pl-5 pb-1">
                    {isRegister
                      ? "I agree to all the Terms and Privacy Policies"
                      : "Remember me"}
                  </div>
                </FormLabel>


                {!isRegister && (
                  <a href="#" className="hover:underline text-root-primary-500">
                    Forgot Password?
                  </a>
                )}
              </div>

              <Button type="submit" disabled={loading} className="w-400 p-20">
                {loading
                  ? isRegister
                    ? "Registering..."
                    : "Logging in..."
                  : isRegister
                  ? "Register"
                  : "Login"}
              </Button>

              <p className="text-center text-sm text-black-500 w-400 p-12">
                {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
                <a href={isRegister ? "/login" : "/register"} className="text-root-primary-500 hover:underline">
                  {isRegister ? "Login!" : "Register!"}
                </a>
              </p>
            </div>
          </div>
        </div>
      </form>
    </Form>
  );
}
