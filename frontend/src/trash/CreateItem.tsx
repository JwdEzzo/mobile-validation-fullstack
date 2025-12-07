"use client";

import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCreateItemMutation } from "@/api/itemApi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { CreateItemRequestDto } from "@/types/request";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
  category: z.string().min(2, {
    message: "Category must be at least 2 characters.",
  }),
  price: z.number(),
});

type FormData = z.infer<typeof formSchema>;

function CreateItem() {
  const [createItem, { isLoading: isCreating, isError: isLoadingError }] =
    useCreateItemMutation();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: undefined,
      category: undefined,
      price: undefined,
    },
  });

  async function onSubmit(data: FormData) {
    try {
      const request: CreateItemRequestDto = {
        name: data.name,
        category: data.category,
        price: data.price,
      };

      await createItem(request).unwrap();
      form.reset();
      console.log("Sending request:", request);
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
    <Card className="w-1/2 mx-auto">
      <CardHeader className="font-bold text-xl">Create an Item</CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8 w-full mx-auto"
          >
            <FormField
              control={form.control}
              name="name"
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
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <FormControl>
                    <Input placeholder="category..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price $</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="price..."
                      {...field}
                      type="number"
                      onChange={(e) => field.onChange(Number(e.target.value))}
                      //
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
  );
}
export default CreateItem;
