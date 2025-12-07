import { useManagerLoginMutation } from "@/auth/authApi";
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
import type { ManagerLoginRequestDto } from "@/types/request";

const managerLoginSchema = z.object({
  username: z.string().min(3, { message: "Username is required" }).max(50),
  password: z.string().min(6, { message: "Password is required" }).max(20),
});

type ManagerLoginSchema = z.infer<typeof managerLoginSchema>;

function ManagerLoginPage() {
  const [managerLogin, { isLoading }] = useManagerLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const managerForm = useForm<ManagerLoginSchema>({
    resolver: zodResolver(managerLoginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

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
          //  phone: response.phone, // This contains username for managers
          //  username: response.phone, // Store username explicitly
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

  return (
    <div className="bg-gray-800 h-screen py-10">
      <Card className="w-1/2 mx-auto bg-gray-900">
        <CardHeader className="font-bold text-xl">
          <div className="flex justify-between items-center">
            <span>Manager Login</span>
          </div>
        </CardHeader>
        <CardContent>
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
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

export default ManagerLoginPage;
