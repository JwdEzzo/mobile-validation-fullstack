import {
  useGetCustomerByPhoneQuery,
  useUpdateCustomerMutation,
} from "@/api/customerApi";
import { useLoginMutation } from "@/auth/authApi";
import { setCredentials } from "@/auth/authSlice";
import { useAuth } from "@/auth/useAuth";
import { useDispatch } from "react-redux";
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
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import z from "zod/v3";

const updateSchema = z.object({
  fullName: z.string().min(5, {
    message: "Username must be at least 5 characters.",
  }),
  address: z.string().min(5, {
    message: "Address must be at least 5 characters.",
  }),
  phone: z.string().min(7, { message: "Phone is required" }).max(15),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" })
    .max(20)
    .optional(),
});

type FormData = z.infer<typeof updateSchema>;

function EditCustomer() {
  const { phone } = useAuth();
  const dispatch = useDispatch();
  const [updateCustomer, { isLoading: isCreating, isError: isLoadingError }] =
    useUpdateCustomerMutation();
  const { data: customer } = useGetCustomerByPhoneQuery(phone!, {
    skip: !phone,
  });
  const [login] = useLoginMutation();
  const navigate = useNavigate();

  const form = useForm<FormData>({
    resolver: zodResolver(updateSchema),
    defaultValues: {
      fullName: customer?.fullName,
      address: customer?.address,
      phone: customer?.phone,
      password: undefined,
    },
  });

  async function onSubmit(data: FormData) {
    try {
      const phoneChanged = data.phone !== customer!.phone;

      const updateData: {
        fullName: string;
        address: string;
        phone: string;
        password?: string;
      } = {
        fullName: data.fullName,
        address: data.address,
        phone: data.phone,
      };

      // Only include password if provided
      if (data.password && data.password.trim() !== "") {
        updateData.password = data.password;
      }

      const request = {
        customerId: customer!.id,
        data: updateData,
      };

      await updateCustomer(request).unwrap();

      if (phoneChanged || (data.password && data.password.trim() !== "")) {
        const passwordToUse = data.password || "";

        if (phoneChanged && passwordToUse.trim() === "") {
          form.setError("password", {
            type: "manual",
            message: "Password is required when changing phone number",
          });
          return;
        }

        const loginResponse = await login({
          phone: data.phone,
          password: passwordToUse,
        }).unwrap();

        // Update auth state with new token and phone
        dispatch(
          setCredentials({
            token: loginResponse.token,
            phone: loginResponse.phone,
            message: loginResponse.message,
          })
        );
      }

      navigate(`/customer/${data.phone}`);
    } catch (error) {
      console.log(error);
    }
  }

  if (isLoadingError) {
    return <div>Error</div>;
  }
  if (isCreating) {
    return <div>Loading...</div>;
  }

  return (
    <div className="bg-gray-900 min-h-screen w-full p-10">
      <Card className="w-1/2 mx-auto bg-gray-800 my-10">
        <CardHeader className="font-bold text-xl">Edit Credentials</CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-8 w-full mx-auto"
            >
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="name..." {...field} />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl>
                      <Input placeholder="category..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="phone..."
                        {...field}
                        onChange={(e) => field.onChange(e.target.value)}
                        //
                      />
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
                        placeholder="password..."
                        {...field}
                        type="password"
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit">Submit</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
export default EditCustomer;
