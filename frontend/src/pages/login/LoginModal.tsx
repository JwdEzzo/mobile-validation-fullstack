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
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { setCredentials } from "@/auth/authSlice";
import type { LoginRequestDto, ManagerLoginRequestDto } from "@/types/request";

const customerLoginSchema = z.object({
  phone: z.string().min(7, { message: "Phone is required" }).max(15),
  password: z.string().min(6, { message: "Password is required" }).max(20),
});

const managerLoginSchema = z.object({
  username: z.string().min(3, { message: "Username is required" }).max(20),
  password: z.string().min(6, { message: "Password is required" }).max(20),
});

interface LoginModalProps {
  isCustomer: boolean;
}

type CustomerLoginSchema = z.infer<typeof customerLoginSchema>;
type ManagerLoginSchema = z.infer<typeof managerLoginSchema>;

function LoginModal({ isCustomer }: LoginModalProps) {
  const [customerLogin, { isLoading: isCustomerLoggingIn }] =
    useLoginMutation();
  const [managerLogin, { isLoading: isManagerLoggingIn }] =
    useManagerLoginMutation();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formSchema = isCustomer ? customerLoginSchema : managerLoginSchema;

  const form = useForm<CustomerLoginSchema | ManagerLoginSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: isCustomer
      ? {
          phone: "",
          password: "",
        }
      : {
          username: "",
          password: "",
        },
  });

  // Type guard functions to determine which type we're working with
  const isCustomerData = (
    data: CustomerLoginSchema | ManagerLoginSchema
  ): data is CustomerLoginSchema => {
    return isCustomer && "phone" in data;
  };

  const isManagerData = (
    data: CustomerLoginSchema | ManagerLoginSchema
  ): data is ManagerLoginSchema => {
    return !isCustomer && "username" in data;
  };
  // function isCustomerData(data: CustomerLoginSchema | ManagerLoginSchema): data is CustomerLoginSchema {
  //    return isCustomer && 'phone' in data;
  // }

  // function isManagerData(data: CustomerLoginSchema | ManagerLoginSchema): data is ManagerLoginSchema {
  //    return !isCustomer && 'username' in data;
  // }

  async function handleLogin(data: CustomerLoginSchema | ManagerLoginSchema) {
    try {
      if (isCustomerData(data)) {
        // Customer login flow
        const customerLoginRequest: LoginRequestDto = {
          phone: data.phone,
          password: data.password,
        };

        // without unwrap, the response will have an additional "error" field
        //   const response:
        //     | {
        //         data: LoginResponseDto;
        //         error?: undefined;
        //       }
        //     | {
        //         data?: undefined;
        //         error: FetchBaseQueryError | SerializedError;
        //       };
        const response = await customerLogin(customerLoginRequest).unwrap();

        // setCredentials now properly handles CustomerLoginResponseDto
        dispatch(setCredentials(response));
        navigate(`/customer/${response.phone}`);
      } else if (isManagerData(data)) {
        // Manager login flow
        const managerLoginRequest: ManagerLoginRequestDto = {
          username: data.username,
          password: data.password,
        };

        const response = await managerLogin(managerLoginRequest).unwrap();

        // setCredentials now properly handles ManagerLoginResponseDto
        dispatch(setCredentials(response));
        navigate("/items");
      }
    } catch (error) {
      form.setError("password", {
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
            <span>{isCustomer ? "Customer Login" : "Manager Login"}</span>
          </div>
        </CardHeader>
        <CardContent>
          {!isCustomer ? (
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleLogin)}
                className="space-y-8 w-full mx-auto"
              >
                <FormField
                  control={form.control}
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
                  control={form.control}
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
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleLogin)}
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
                  Login
                </Button>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default LoginModal;
