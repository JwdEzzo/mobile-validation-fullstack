import { Provider } from "react-redux";
import "./App.css";
import { ThemeProvider } from "./theme/ThemeProvider";
import { store } from "./store/store";
import ItemsTable from "./pages/items/ItemsTable";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./auth/ProtectedRoute";
import CustomerDashboard from "./pages/customers/CustomerDashboard";
import EditCustomer from "./pages/customers/EditCustomer";
import { SubmitOrderRouted } from "./pages/orders/SubmitOrder";
import SubmitAnotherOrder from "./pages/orders/SubmitAnotherOrder";
import { EditOrderRouted } from "./pages/orders/EditOrder";
import EditItem from "./pages/items/EditItem";
import CreateItem2 from "./pages/items/CreateItem2";
import { CustomerLoginPage2Routed } from "./pages/login/CustomerLoginPage2";
import { ManagerLoginPage2Routed } from "./pages/login/ManagerLoginPage2";

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <BrowserRouter>
          <Routes>
            <Route
              path="/customer/:phone"
              element={
                <ProtectedRoute>
                  <CustomerDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/items"
              element={
                <ProtectedRoute>
                  <ItemsTable />
                </ProtectedRoute>
              }
            />

            <Route
              path="/items/create"
              element={
                <ProtectedRoute>
                  <CreateItem2 />
                </ProtectedRoute>
              }
            />

            <Route
              path="/items/edit/:itemId"
              element={
                <ProtectedRoute>
                  <EditItem />
                </ProtectedRoute>
              }
            />

            <Route
              path="/customer/:phone/edit-credentials"
              element={
                <ProtectedRoute>
                  <EditCustomer />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/:phone/edit/order/:orderId"
              element={
                <ProtectedRoute>
                  <EditOrderRouted />
                </ProtectedRoute>
              }
            />

            <Route
              path="/customer/:phone/submit-another"
              element={
                <ProtectedRoute>
                  <SubmitAnotherOrder />
                </ProtectedRoute>
              }
            />

            <Route path="/" element={<SubmitOrderRouted />} />
            <Route path="/login" element={<CustomerLoginPage2Routed />} />
            <Route path="/managerlogin" element={<ManagerLoginPage2Routed />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
}
export default App;
