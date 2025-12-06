import { useLoginMutation } from "@/auth/authApi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v3";
import { setCredentials } from "@/auth/authSlice";
import type { LoginRequestDto } from "@/types/request";

const loginSchema = z.object({
  phone: z.string().min(7, { message: "Phone is required" }).max(15),
  password: z.string().min(6, { message: "Password is required" }).max(20),
});

type LoginSchema = z.infer<typeof loginSchema>;

function LoginPage() {
  const [login, { isLoading: isLoggingIn }] = useLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  async function handleFormSubmit(data: LoginSchema) {
    try {
      const loginRequest: LoginRequestDto = {
        phone: data.phone,
        password: data.password,
      };

      const response = await login(loginRequest).unwrap();
      dispatch(
        setCredentials({
          token: response.token,
          phone: response.phone,
          message: "You are logged in",
        })
      );
      navigate(`/customer/${response.phone}`);
    } catch (error) {
      // Set error field for login failure
      form.setError("password", {
        type: "manual",
        message: "Invalid phone number or password. Please try again.",
      });
      console.log("Error logging in: ", error);
    }
  }

  return (
    <div className="bg-gray-800 h-screen py-10">
      <Card className="w-1/2 mx-auto bg-gray-900 ">
        <CardHeader className="font-bold text-xl">Submit Order</CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleFormSubmit)}
              className="space-y-8 w-full mx-auto"
            >
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="phone number..." {...field} />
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
                      <Input placeholder="password..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">
                {" "}
                {isLoggingIn ? "Logging in" : "Login"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

export default LoginPage;
