import type {
  CustomerLoginResponseDto,
  ManagerLoginResponseDto,
} from "@/types/response";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState } from "./authApi";

// Loading auth credentials from storage if the user had already logged in before
const loadAuthFromStorage = (): AuthState => {
  // Try getting the token and username from local storage
  try {
    const token = localStorage.getItem("token");
    const phone = localStorage.getItem("phone");
    const username = localStorage.getItem("username");
    const role = localStorage.getItem("role");

    // if token and (phone or username) exist, then return them and authenticate the user
    if (token && (phone || username)) {
      return {
        token,
        phone: phone || null,
        username: username || null,
        role: role || null,
        isAuthenticated: true,
      };
    }
    // Catch error
  } catch (error) {
    console.error("Error loading auth from storage:", error);
  }

  // return no token, no username , and dont authenticate the user by default
  return {
    token: null,
    phone: null,
    username: null,
    role: null,
    isAuthenticated: false,
  };
};

// Define the initial state as the loadAuthFromStorage
const initialState: AuthState = loadAuthFromStorage();

// Union type for login responses to make setCredentials type-safe
type LoginResponsePayload = CustomerLoginResponseDto | ManagerLoginResponseDto;

// Redux Slice for auth credentials
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Define reducer function: setCredentials
    // Handles both customer (phone) and manager (username) login responses
    setCredentials: (state, action: PayloadAction<LoginResponsePayload>) => {
      const { token, role } = action.payload;

      // Check if this is a customer response (has phone) or manager response (has username)
      if ("phone" in action.payload) {
        // Customer login: phone is present
        const { phone } = action.payload as CustomerLoginResponseDto;
        state.token = token;
        state.phone = phone;
        state.username = null; // Customers don't have username
        state.role = role || null;
        state.isAuthenticated = true;

        // Store in localStorage
        localStorage.setItem("token", token);
        localStorage.setItem("phone", phone);
        localStorage.removeItem("username"); // Clear username for customer
        if (role) {
          localStorage.setItem("role", role);
        }
      } else if ("username" in action.payload) {
        // Manager login: username is present
        const { username } = action.payload as ManagerLoginResponseDto;
        state.token = token;
        state.phone = null; // Managers don't have phone
        state.username = username;
        state.role = role || null;
        state.isAuthenticated = true;

        // Store in localStorage
        localStorage.setItem("token", token);
        localStorage.setItem("username", username);
        localStorage.removeItem("phone"); // Clear phone for manager
        if (role) {
          localStorage.setItem("role", role);
        }
      }
    },
    // Define reducer function for logging out
    logout: (state) => {
      // Set the credentials to null
      state.token = null;
      state.phone = null;
      state.username = null;
      state.role = null;
      state.isAuthenticated = false;

      // Clear localStorage
      localStorage.removeItem("token");
      localStorage.removeItem("phone");
      localStorage.removeItem("username");
      localStorage.removeItem("role");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
