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
import {
  useCreateItemMutation,
  useGetItemByIdQuery,
  useUpdateItemMutation,
} from "@/api/itemApi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { CreateItemRequestDto } from "@/types/request";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { Undo } from "lucide-react";

interface ItemModalProps {
  isEditing: boolean;
}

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

function ItemModal({ isEditing }: ItemModalProps) {
  const [createItem, { isLoading: isCreating, isError: isCreatingError }] =
    useCreateItemMutation();
  const [updateItem, { isLoading: isUpdating, isError: isUpdatingError }] =
    useUpdateItemMutation();
  const { itemId } = useParams<{ itemId: string }>();
  // Only fetch item data when editing
  const { data: itemData } = useGetItemByIdQuery(itemId!, {
    skip: !isEditing || !itemId,
  });

  const navigate = useNavigate();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: undefined,
      category: undefined,
      price: undefined,
    },
  });

  // {
  //   name: itemData?.name,
  //   category: itemData?.category,
  //   price: itemData?.price,
  // }

  useEffect(() => {
    if (isEditing && itemData) {
      form.reset({
        name: itemData.name,
        category: itemData.category,
        price: itemData.price,
      });
    } else if (!isEditing) {
      // Reset to empty values when creating new item
      form.reset({
        name: "",
        category: "",
        price: 0,
      });
    }
  }, [isEditing, itemData, form]);

  async function onSubmit(data: FormData) {
    try {
      const request: CreateItemRequestDto = {
        name: data.name,
        category: data.category,
        price: data.price,
      };

      if (isEditing) {
        await updateItem({ itemId: itemId!, requestDto: request }).unwrap();
        form.reset();
        console.log("Sending request:", request);
      } else {
        await createItem(request).unwrap();
        form.reset();
        console.log("Sending request:", request);
      }
    } catch (error) {
      console.log(error);
    }
  }

  if (isCreatingError || isUpdatingError) {
    return <div>Error</div>;
  }
  if (isCreating || isUpdating) {
    return <div>Loading...</div>;
  }

  return (
    <div className="h-screen pt-10 bg-gray-800">
      <Card className="w-1/2 mx-auto bg-gray-900">
        <CardHeader className="font-bold text-xl">
          <div className="flex items-center justify-between">
            <div>{isEditing ? "Edit the item" : "Create an item"}</div>
            <div>
              <Button onClick={() => navigate("/items")}>
                <Undo /> Back
              </Button>
            </div>
          </div>
        </CardHeader>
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
              <Button
                type="submit"
                onClick={() => navigate("/items")}
                //
              >
                Submit
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
export default ItemModal;
