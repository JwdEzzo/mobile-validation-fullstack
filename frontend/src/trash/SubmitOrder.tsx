import { useSubmitOrderMutation } from "@/api/orderApi";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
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
import { z } from "zod";
import { type SubmitOrderRequestDto } from "@/types/request";
import { useGetAllItemsQuery } from "@/api/itemApi";
import { useState } from "react";
import { Trash, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const formSchema = z.object({
  fullName: z.string().min(6, { message: "Name is required" }),
  address: z.string().min(6, { message: "Address is required" }),
  phone: z.string().min(7, { message: "Phone is required" }).max(15),
  password: z.string().min(6, { message: "Password is required" }).max(20),
});

type FormData = z.infer<typeof formSchema>;

function SubmitOrder() {
  const [submitOrder, { isLoading: isSubmitting, isError: isLoadingError }] =
    useSubmitOrderMutation();
  const [cart, setCart] = useState<Map<string, number>>(
    new Map<string, number>()
  );
  const [inputQuantities, setInputQuantities] =
    useState<Record<string, number>>();

  const navigate = useNavigate();

  const {
    data: items,
    isLoading: isItemsLoading,
    isError: isItemsError,
  } = useGetAllItemsQuery();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: undefined,
      address: undefined,
      phone: undefined,
      password: undefined,
    },
  });

  function addToCart(itemName: string, quantity: number) {
    if (quantity <= 0) return;
    setCart((prevCart) => {
      const newCart = new Map(prevCart);
      const currentQuantity = newCart.get(itemName) || 0;
      newCart.set(itemName, currentQuantity + quantity);
      return newCart;
    });
    setInputQuantities((prev) => ({ ...prev, [itemName]: 0 }));
  }

  function removeFromCart(itemName: string) {
    setCart((prevCart) => {
      const newCart = new Map(prevCart);
      newCart.delete(itemName);
      return newCart;
    });
  }

  function handleQuantityChange(itemName: string, value: string) {
    const newQuantity = parseInt(value) || 0;
    setInputQuantities((prevQuantities) => ({
      ...prevQuantities,
      [itemName]: newQuantity,
    }));
  }

  function getItemById(itemName: string) {
    return items?.find((item) => item.name === itemName);
  }

  function getTotalPrice() {
    let totalPrice = 0;
    for (const [itemName, quantity] of cart.entries()) {
      const item = getItemById(itemName);
      if (item) {
        totalPrice += item.price * quantity;
      }
    }
    return totalPrice;
  }

  async function onSubmit(data: FormData) {
    try {
      const itemsNamesWithQuantity = Object.fromEntries(cart);

      const request: SubmitOrderRequestDto = {
        fullName: data.fullName,
        address: data.address,
        phone: data.phone,
        password: data.password,
        itemsNamesWithQuantity,
      };

      await submitOrder(request).unwrap();
      form.reset();
      setCart(new Map());
      setInputQuantities({});
      navigate(`/customer/${data.phone}`);
    } catch (error) {
      console.error("Order submission failed:", error);
    }
  }

  if (isLoadingError || isItemsError) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-96">
          <CardContent className="pt-6">
            <p className="text-center text-red-500 text-lg">
              Failed to load items. Please try again.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isSubmitting || isItemsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-96">
          <CardContent className="pt-6">
            <p className="text-center text-lg">Loading...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-white ">
            Order Your Items
          </h1>
          <p className=" text-white ">
            Browse our selection and add items to your cart
          </p>
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {items?.map((item) => (
            <Card
              key={item.id}
              className="hover:shadow-lg transition-shadow duration-300 flex flex-col bg-gray-900 text-white border-gray-800"
            >
              <CardHeader className="pb-3">
                <h3 className="font-bold text-xl text-white">{item.name}</h3>
              </CardHeader>
              <CardContent className="grow">
                <div className="space-y-2">
                  <p className="text-sm text-gray-400">
                    <span className="font-medium">Category:</span>{" "}
                    {item.category}
                  </p>
                  <p className="text-2xl font-bold text-white">${item.price}</p>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-2 pt-4">
                <Input
                  type="number"
                  placeholder="Quantity"
                  min="0"
                  className="w-full bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                  value={inputQuantities?.[item.name] || ""}
                  onChange={(e) =>
                    handleQuantityChange(item.name, e.target.value)
                  }
                />
                <Button
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white"
                  onClick={() =>
                    addToCart(item.name, inputQuantities?.[item.name] || 0)
                  }
                  disabled={
                    !inputQuantities?.[item.name] ||
                    inputQuantities?.[item.name] <= 0
                  }
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Cart Section */}
        {cart.size > 0 && (
          <div className="mb-8">
            <Card className="shadow-lg bg-gray-900">
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <ShoppingCart className="w-6 h-6" />
                    Your Cart
                  </h2>
                  <span className="text-2xl font-bold text-gray-900">
                    ${getTotalPrice().toFixed(2)}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Array.from(cart.entries()).map(([itemName, quantity]) => {
                    const item = getItemById(itemName);
                    return (
                      <div
                        key={itemName}
                        className="flex items-center justify-between p-4 
                        bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                      >
                        <div className="grow">
                          <p className="font-semibold ">{itemName}</p>
                          <p className="text-sm ">
                            Quantity: {quantity} x ${item?.price} = $
                            {((item?.price || 0) * quantity).toFixed(2)}
                          </p>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => removeFromCart(itemName)}
                          className="ml-4 dark:hover:bg-red-600 transition-all"
                        >
                          <Trash className="w-4 h-4" />
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Order Form */}
        <Card className="max-w-2xl mx-auto shadow-lg bg-gray-900">
          <CardHeader className=" border-b text-white">
            <h2 className="text-2xl font-bold ">Submit Your Order</h2>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className=" font-medium">Full Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your full name"
                          {...field}
                          className="border-gray-300"
                        />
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
                      <FormLabel className=" font-medium">Address</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your delivery address"
                          {...field}
                          className="border-gray-300"
                        />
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
                      <FormLabel className=" font-medium">
                        Phone Number
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your phone number"
                          {...field}
                          onChange={(e) => field.onChange(e.target.value)}
                          className="border-gray-300"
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
                      <FormLabel className=" font-medium">Password</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Create a password"
                          {...field}
                          type="password"
                          onChange={(e) => field.onChange(e.target.value)}
                          className="border-gray-300"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full text-lg py-6"
                  disabled={cart.size === 0}
                >
                  Submit Order
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Login Link */}
        <div className="text-center mt-6">
          <p>
            Already ordered?{" "}
            <Link
              to="/login"
              className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
            >
              Login
            </Link>{" "}
            to modify or cancel your order
          </p>
        </div>
      </div>
    </div>
  );
}

export default SubmitOrder;
