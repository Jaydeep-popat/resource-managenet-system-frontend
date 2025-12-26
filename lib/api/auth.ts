import axiosInstance from "./axios-instance"
import type {
  User,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  RefreshResponse,
  LogoutResponse,
} from "@/types"

/**
 * Authentication API - matches API_ENDPOINTS.md Section 1
 */
export const authApi = {
  /**
   * POST /auth/login
   * Login and receive authentication tokens.
   * Tokens are also set as HTTP-only cookies.
   */
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await axiosInstance.post<LoginResponse>("/auth/login", {
      email,
      password,
    } as LoginRequest)
    return response.data
  },

  /**
   * POST /auth/register
   * Register a new user account.
   * Returns user data (not wrapped in { user })
   */
  register: async (name: string, email: string, password: string): Promise<RegisterResponse> => {
    const response = await axiosInstance.post<RegisterResponse>("/auth/register", {
      name,
      email,
      password,
    } as RegisterRequest)
    return response.data
  },

  /**
   * POST /auth/logout
   * Logout and clear authentication cookies.
   */
  logout: async (): Promise<LogoutResponse> => {
    const response = await axiosInstance.post<LogoutResponse>("/auth/logout")
    return response.data
  },

  /**
   * POST /auth/refresh
   * Refresh access token using refresh token from cookie.
   */
  refreshToken: async (): Promise<RefreshResponse> => {
    const response = await axiosInstance.post<RefreshResponse>("/auth/refresh")
    return response.data
  },

  /**
   * GET /auth/me
   * Get current authenticated user's profile.
   */
  getProfile: async (): Promise<User> => {
    const response = await axiosInstance.get<User>("/auth/me")
    return response.data
  },
}
