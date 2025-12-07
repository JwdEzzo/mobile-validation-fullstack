import { useLoginMutation, useManagerLoginMutation } from "@/auth/authApi";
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
import type { LoginRequestDto, ManagerLoginRequestDto } from "@/types/request";
import { useState } from "react";

const customerLoginSchema = z.object({
  phone: z.string().min(7, { message: "Phone is required" }).max(15),
  password: z.string().min(6, { message: "Password is required" }).max(20),
});

const managerLoginSchema = z.object({
  username: z.string().min(3, { message: "Username is required" }).max(50),
  password: z.string().min(6, { message: "Password is required" }).max(20),
});

type CustomerLoginSchema = z.infer<typeof customerLoginSchema>;
type ManagerLoginSchema = z.infer<typeof managerLoginSchema>;

function LoginPage() {
  const [isManagerLogin, setIsManagerLogin] = useState(false);
  const [customerLogin, { isLoading: isCustomerLoggingIn }] =
    useLoginMutation();
  const [managerLogin, { isLoading: isManagerLoggingIn }] =
    useManagerLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const customerForm = useForm<CustomerLoginSchema>({
    resolver: zodResolver(customerLoginSchema),
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  const managerForm = useForm<ManagerLoginSchema>({
    resolver: zodResolver(managerLoginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  async function handleCustomerLogin(data: CustomerLoginSchema) {
    try {
      const loginRequest: LoginRequestDto = {
        phone: data.phone,
        password: data.password,
      };

      const response = await customerLogin(loginRequest).unwrap();
      dispatch(
        setCredentials({
          token: response.token,
          phone: response.phone,
          message: response.message,
          role: response.role,
        })
      );
      navigate(`/customer/${response.phone}`);
    } catch (error) {
      customerForm.setError("password", {
        type: "manual",
        message: "Invalid phone number or password. Please try again.",
      });
      console.log("Error logging in: ", error);
    }
  }

  async function handleManagerLogin(data: ManagerLoginSchema) {
    try {
      const loginRequest: ManagerLoginRequestDto = {
        username: data.username,
        password: data.password,
      };

      const response = await managerLogin(loginRequest).unwrap();
      // Backend returns username in the phone field for managers
      dispatch(
        setCredentials({
          token: response.token,
          // phone: response.phone, // This contains username for managers
          // username: response.phone, // Store username explicitly
          message: response.message,
          role: response.role,
        })
      );
      // Navigate to items page for managers
      navigate("/items");
    } catch (error) {
      managerForm.setError("password", {
        type: "manual",
        message: "Invalid username or password. Please try again.",
      });
      console.log("Error logging in: ", error);
    }
  }

  const isLoading = isCustomerLoggingIn || isManagerLoggingIn;

  return (
    <div className="bg-gray-800 h-screen py-10">
      <Card className="w-1/2 mx-auto bg-gray-900 ">
        <CardHeader className="font-bold text-xl">
          <div className="flex justify-between items-center">
            <span>{isManagerLogin ? "Manager Login" : "Customer Login"}</span>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsManagerLogin(!isManagerLogin);
                customerForm.reset();
                managerForm.reset();
              }}
            >
              {isManagerLogin
                ? "Switch to Customer Login"
                : "Switch to Manager Login"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isManagerLogin ? (
            <Form {...managerForm}>
              <form
                onSubmit={managerForm.handleSubmit(handleManagerLogin)}
                className="space-y-8 w-full mx-auto"
              >
                <FormField
                  control={managerForm.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input placeholder="username..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={managerForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="password..."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Logging in..." : "Login as Manager"}
                </Button>
              </form>
            </Form>
          ) : (
            <Form {...customerForm}>
              <form
                onSubmit={customerForm.handleSubmit(handleCustomerLogin)}
                className="space-y-8 w-full mx-auto"
              >
                <FormField
                  control={customerForm.control}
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
                  control={customerForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="password..."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Logging in..." : "Login as Customer"}
                </Button>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default LoginPage;
