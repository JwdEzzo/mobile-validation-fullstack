import { useGetCustomerByPhoneQuery } from "@/api/customerApi";
import {
  useDeleteOrderMutation,
  useGetOrderByCustomerIdQuery,
  useGetOrderCountByCustomerNameQuery,
  useGetTotalPricesByCustomerNameQuery,
} from "@/api/orderApi";
import { logout } from "@/auth/authSlice";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DollarSign,
  Inbox,
  MapPin,
  Phone,
  User,
  User2,
  ShoppingBag,
  Package,
  Edit,
  Trash2,
  MailCheck,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

function CustomerDashboard() {
  const [isConfirm, setIsConfirm] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null); // Track which order to delete
  const { phone } = useParams();
  const {
    data: customer,
    isLoading: isCustomerLoading,
    isError: isCustomerError,
  } = useGetCustomerByPhoneQuery(phone!, {
    skip: !phone,
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    data: orders,
    isLoading: isOrdersLoading,
    isError: isOrdersError,
  } = useGetOrderByCustomerIdQuery(customer?.id || "", {
    skip: !customer?.id,
  });

  const { data: ordersCount } = useGetOrderCountByCustomerNameQuery(
    customer?.fullName || "",
    {
      skip: !customer?.fullName,
    }
  );

  const { data: totalPrice } = useGetTotalPricesByCustomerNameQuery(
    customer?.fullName || "",
    {
      skip: !customer?.fullName,
    }
  );

  const [deleteOrder] = useDeleteOrderMutation();

  function handleLogout() {
    if (isConfirm) {
      dispatch(logout());
      navigate("/");
    } else {
      setIsConfirm(true);
      setTimeout(() => {
        setIsConfirm(false);
      }, 3000);
    }
  }

  function handleLogoutCancel() {
    setIsConfirm(false);
  }
  // 1) Click on the delete button
  // 2) This will set the orderToDeleteId as the order id of the clicked button
  // 3) After 3 seconds of inactivity, orderToDeleteId will be set back to null
  // 4) If the orderToDeleteId is the same as the order id of the clicked button, then delete the order
  function handleDelete(orderId: string) {
    if (orderToDelete === orderId) {
      deleteOrder(orderId)
        .unwrap()
        .then(() => {
          setOrderToDelete(null); // Reset after successful deletion
        })
        .catch((error) => {
          console.error("Failed to delete order:", error);
          setOrderToDelete(null); // Reset if failed
        });
    } else {
      // Show confirmation
      setOrderToDelete(orderId);
      setTimeout(() => {
        setOrderToDelete(null);
      }, 3000);
    }
  }

  console.log(orderToDelete);

  function handleDeleteCancel() {
    setOrderToDelete(null);
  }

  if (isCustomerLoading || isOrdersLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl font-medium text-gray-600">Loading...</div>
      </div>
    );
  }

  if (isCustomerError || isOrdersError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl font-medium text-red-600">
          Error loading data
        </div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl font-medium text-gray-600">
          Customer not found
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="w-3/4 mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              Welcome back, {customer.fullName}!
            </h1>
            <p className="text-gray-300 mt-1">
              Manage your orders and account information
            </p>
          </div>
          <div>
            <Button
              variant={isConfirm ? "destructive" : "default"}
              onClick={handleLogout}
              onMouseLeave={isConfirm ? handleLogoutCancel : undefined}
              className={
                isConfirm
                  ? "bg-red-700 dark:hover:bg-red-800"
                  : "dark:hover:bg-red-600"
              }
            >
              {isConfirm ? <>Confirm Logout</> : "Logout"}
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Account Information Card */}
          <Card className="md:col-span-1 bg-gray-800">
            <CardHeader>
              <div className="flex gap-2 items-center">
                <User className="w-6 h-6  [@media(min-width:768px)_and_(max-width:1065px)]::hidden" />
                <p className="text-lg font-bold text-white  [@media(min-width:768px)_and_(max-width:1065px)]:hidden">
                  Account Information
                </p>
                <Button
                  className="bg-blue-400 text-gray-200 dark:hover:bg-blue-500"
                  onClick={() =>
                    navigate(`/customer/${customer.phone}/edit-credentials`)
                  }
                >
                  Edit
                  <Edit />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h2 className="flex font-light items-center gap-2 text-gray-400 text-sm mb-1">
                    <User2 className="w-4 h-4" />
                    Full Name
                  </h2>
                  <p className="ml-6 font-medium text-white">
                    {customer.fullName}
                  </p>
                </div>
                <div>
                  <h2 className="flex font-light items-center gap-2 text-gray-400 text-sm mb-1">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </h2>
                  <p className="ml-6 font-medium text-white">
                    +{customer.phone}
                  </p>
                </div>
                <div>
                  <h2 className="flex font-light items-center gap-2 text-gray-400 text-sm mb-1">
                    <MapPin className="w-4 h-4" />
                    Address
                  </h2>
                  <p className="ml-6 font-medium text-white">
                    {customer.address}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Count Card */}
          <Card className="bg-gray-800">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Inbox className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-semibold text-blue-400">
                  Total Orders
                </h2>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-blue-300">
                {ordersCount}
              </div>
              <p className="text-sm text-blue-400 mt-1">Orders placed</p>
            </CardContent>
          </Card>

          {/* Total Price Card */}
          <Card className="bg-gray-800">
            <CardHeader>
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-300" />
                <h2 className="text-lg font-semibold pb-1 text-green-400">
                  Total Spent
                </h2>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-green-600">
                ${totalPrice}
              </div>
              <p className="text-sm text-green-700 mt-1">Lifetime value</p>
            </CardContent>
          </Card>
        </div>

        {/* Order List */}
        <div className="mt-8">
          <div className="flex items-center gap-2 mb-4 justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-gray-300" />
              <h2 className="text-2xl font-bold text-white">Your Orders</h2>
            </div>
            <Button
              className="bg-green-300 dark:hover:bg-green-400"
              onClick={() =>
                navigate(`/customer/${customer.phone}/submit-another`)
              }
            >
              <MailCheck className="w-6 h-6" />
              <span>Order More</span>
            </Button>
          </div>

          {orders && orders.length > 0 ? (
            <div className="space-y-4">
              {orders.map((order) => (
                <Card
                  key={order.id}
                  className="hover:shadow-lg transition-shadow duration-300 bg-gray-800"
                >
                  <CardHeader className="border-b">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Package className="w-5 h-5" />
                        <div>
                          <h3 className="font-semibold text-lg flex gap-2 text-white">
                            Order #{order.id.slice(0, 8)}
                            <div className="text-green-500 font-bold">
                              ${order.totalPrice}
                            </div>
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          className="bg-blue-400 text-gray-200 dark:hover:bg-blue-500"
                          onClick={() =>
                            navigate(
                              `/customer/${customer.phone}/edit/order/${order.id}`
                            )
                          }
                        >
                          Edit
                          <Edit className="ml-2" />
                        </Button>
                        <Button
                          variant="destructive"
                          className="text-gray-200 dark:hover:bg-red-500"
                          onClick={() => handleDelete(order.id)}
                          onMouseLeave={() => {
                            if (orderToDelete === order.id) {
                              handleDeleteCancel();
                            }
                          }}
                        >
                          {orderToDelete === order.id
                            ? "Confirm Delete"
                            : "Delete"}
                          <Trash2 className="ml-2" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h4 className="text-sm font-semibold text-white mb-3">
                      Items:
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {Array.from(
                        Object.entries(order.itemsWithQuantities)
                      ).map(([itemName, quantity]) => (
                        <div
                          key={itemName}
                          className="flex justify-between items-center p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
                        >
                          <span className="font-medium text-white">
                            {itemName}
                          </span>
                          <Badge variant="secondary" className="ml-2">
                            Qty: {quantity}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="py-12 bg-gray-800">
              <CardContent>
                <div className="text-center">
                  <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">
                    No orders yet
                  </h3>
                  <p className="text-gray-500">
                    Start shopping to see your orders here
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default CustomerDashboard;
