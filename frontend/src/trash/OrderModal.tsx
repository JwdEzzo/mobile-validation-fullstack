import {
  useSubmitAnotherOrderMutation,
  useSubmitOrderMutation,
} from "@/api/orderApi";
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
import { useGetAllItemsQuery } from "@/api/itemApi";
import { useState } from "react";
import { Trash, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/auth/useAuth";

interface OrderModalProps {
  isNewCustomer: boolean;
}

// Define schemas separately
const newCustomerFormSchema = z.object({
  fullName: z.string().min(6, { message: "Name is required" }),
  address: z.string().min(6, { message: "Address is required" }),
  phone: z.string().min(7, { message: "Phone is required" }).max(15),
  password: z.string().min(6, { message: "Password is required" }).max(20),
});

const existingCustomerFormSchema = z.object({
  password: z.string().min(6, { message: "Password is required" }).max(20),
});

type NewCustomerData = z.infer<typeof newCustomerFormSchema>;
type ExistingCustomerData = z.infer<typeof existingCustomerFormSchema>;

function OrderModal({ isNewCustomer }: OrderModalProps) {
  const { phone } = useAuth();
  const navigate = useNavigate();

  // Use the appropriate mutation based on customer type
  const [submitOrder, { isLoading: isSubmittingNew }] =
    useSubmitOrderMutation();
  const [submitAnotherOrder, { isLoading: isSubmittingExisting }] =
    useSubmitAnotherOrderMutation();

  const [cart, setCart] = useState<Map<string, number>>(
    new Map<string, number>()
  );
  const [inputQuantities, setInputQuantities] = useState<
    Record<string, number>
  >({});

  const {
    data: items,
    isLoading: isItemsLoading,
    isError: isItemsError,
  } = useGetAllItemsQuery();

  // CONDITIONAL: Choose schema based on customer type
  const formSchema = isNewCustomer
    ? newCustomerFormSchema
    : existingCustomerFormSchema;

  // CONDITIONAL: Set default values based on customer type
  const form = useForm<NewCustomerData | ExistingCustomerData>({
    resolver: zodResolver(formSchema),
    defaultValues: isNewCustomer
      ? {
          fullName: "",
          address: "",
          phone: "",
          password: "",
        }
      : {
          phone: "",
          password: "",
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
    setInputQuantities((prev) => ({
      ...prev,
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

  async function onSubmit(data: NewCustomerData | ExistingCustomerData) {
    try {
      const itemsNamesWithQuantity = Object.fromEntries(cart);

      // CONDITIONAL: Call different API based on customer type
      if (isNewCustomer) {
        // Type assertion - we know it's NewCustomerData when isNewCustomer is true
        const newCustomerData = data as NewCustomerData;
        await submitOrder({
          fullName: newCustomerData.fullName,
          address: newCustomerData.address,
          phone: newCustomerData.phone,
          password: newCustomerData.password,
          itemsNamesWithQuantity,
        }).unwrap();

        form.reset();
        setCart(new Map());
        setInputQuantities({});
        navigate(`/customer/${newCustomerData.phone}`);
      } else {
        // Type assertion - we know it's ExistingCustomerData when isNewCustomer is false
        const existingCustomerData = data as ExistingCustomerData;
        await submitAnotherOrder({
          password: existingCustomerData.password,
          itemsNamesWithQuantity,
        }).unwrap();

        form.reset();
        setCart(new Map());
        setInputQuantities({});
        navigate(`/customer/${phone}`);
      }
    } catch (error) {
      console.error("Order submission failed:", error);
    }
  }

  // Loading and error states
  if (isItemsError) {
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

  if (isItemsLoading) {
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

  const isSubmitting = isSubmittingNew || isSubmittingExisting;

  return (
    <div className="min-h-screen bg-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-white">
            {/* CONDITIONAL: Different title based on customer type */}
            {isNewCustomer ? "Place Your First Order" : "Order More Items"}
          </h1>
          <p className="text-white">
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

        {/* CONDITIONAL: Only show cart if it has items */}
        {cart.size > 0 && (
          <div className="mb-8">
            <Card className="shadow-lg bg-gray-900">
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <ShoppingCart className="w-6 h-6" />
                    Your Cart
                  </h2>
                  <span className="text-2xl font-bold text-white">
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
                        className="flex items-center justify-between p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                      >
                        <div className="grow">
                          <p className="font-semibold text-white">{itemName}</p>
                          <p className="text-sm text-gray-400">
                            Quantity: {quantity} x ${item?.price} = $
                            {((item?.price || 0) * quantity).toFixed(2)}
                          </p>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => removeFromCart(itemName)}
                          className="ml-4"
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
          <CardHeader className="border-b text-white">
            <h2 className="text-2xl font-bold">
              {/* CONDITIONAL: Different heading */}
              {isNewCustomer ? "Customer Information" : "Login to Continue"}
            </h2>
          </CardHeader>
          <CardContent className={isNewCustomer ? "pt-6" : undefined}>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* CONDITIONAL RENDERING: Show these fields ONLY for new customers */}
                {isNewCustomer && (
                  <>
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white font-medium">
                            Full Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter your full name"
                              {...field}
                              className="bg-gray-800 border-gray-700 text-white"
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
                          <FormLabel className="text-white font-medium">
                            Address
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter your delivery address"
                              {...field}
                              className="bg-gray-800 border-gray-700 text-white"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}

                {isNewCustomer && (
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white font-medium">
                          Phone Number
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your phone number"
                            {...field}
                            className="bg-gray-800 border-gray-700 text-white"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white font-medium">
                        {/* CONDITIONAL: Different label text */}
                        {isNewCustomer ? "Create Password" : "Password"}
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder={
                            isNewCustomer
                              ? "Create a password"
                              : "Enter your password"
                          }
                          {...field}
                          type="password"
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full text-lg py-6"
                  disabled={cart.size === 0 || isSubmitting}
                >
                  {/* CONDITIONAL: Different button text based on loading state and customer type */}
                  {isSubmitting
                    ? "Submitting..."
                    : isNewCustomer
                    ? "Submit Order"
                    : "Place Another Order"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* CONDITIONAL: Different footer based on customer type */}
        <div className="text-center mt-6">
          {isNewCustomer ? (
            <p className="text-white">
              Already ordered?{" "}
              <Link
                to="/login"
                className="text-blue-400 hover:text-blue-300 font-medium hover:underline"
              >
                Login
              </Link>{" "}
              to modify or cancel your order
            </p>
          ) : (
            <p className="text-white">
              Need to{" "}
              <Link
                to={`/customer/${phone}`}
                className="text-blue-400 hover:text-blue-300 font-medium hover:underline"
              >
                view your orders
              </Link>
              ?
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default OrderModal;
