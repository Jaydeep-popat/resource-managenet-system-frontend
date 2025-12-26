import axiosInstance from "./axios-instance"
import type {
    User,
    CreateUserRequest,
    UpdateUserRequest,
    MessageResponse,
} from "@/types"

/**
 * Users API - matches API_ENDPOINTS.md Section 2
 * Note: All endpoints require admin role.
 */
export const usersApi = {
    /**
     * POST /users
     * Create a new user (admin can assign any role).
     */
    createUser: async (data: CreateUserRequest): Promise<User> => {
        const response = await axiosInstance.post<User>("/users", data)
        return response.data
    },

    /**
     * GET /users
     * Get all users.
     */
    getAllUsers: async (): Promise<User[]> => {
        const response = await axiosInstance.get<User[]>("/users")
        return response.data
    },

    /**
     * GET /users/:id
     * Get a single user by ID.
     */
    getUserById: async (id: number): Promise<User> => {
        const response = await axiosInstance.get<User>(`/users/${id}`)
        return response.data
    },

    /**
     * PATCH /users/:id
     * Update a user.
     */
    updateUser: async (id: number, data: UpdateUserRequest): Promise<User> => {
        const response = await axiosInstance.patch<User>(`/users/${id}`, data)
        return response.data
    },

    /**
     * DELETE /users/:id
     * Delete a user.
     */
    deleteUser: async (id: number): Promise<MessageResponse> => {
        const response = await axiosInstance.delete<MessageResponse>(`/users/${id}`)
        return response.data
    },
}
