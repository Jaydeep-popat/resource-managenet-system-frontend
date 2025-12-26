import axiosInstance from "./axios-instance"
import type {
    ResourceType,
    CreateResourceTypeRequest,
    UpdateResourceTypeRequest,
    MessageResponse,
} from "@/types"

/**
 * Resource Types API - matches API_ENDPOINTS.md Section 4
 */
export const resourceTypesApi = {
    /**
     * POST /resource-types
     * Create a new resource type.
     * Requires admin role.
     */
    createResourceType: async (data: CreateResourceTypeRequest): Promise<ResourceType> => {
        const response = await axiosInstance.post<ResourceType>("/resource-types", data)
        return response.data
    },

    /**
     * GET /resource-types
     * Get all resource types.
     */
    getAllResourceTypes: async (): Promise<ResourceType[]> => {
        const response = await axiosInstance.get<ResourceType[]>("/resource-types")
        return response.data
    },

    /**
     * GET /resource-types/:id
     * Get a single resource type by ID.
     */
    getResourceTypeById: async (id: number): Promise<ResourceType> => {
        const response = await axiosInstance.get<ResourceType>(`/resource-types/${id}`)
        return response.data
    },

    /**
     * PATCH /resource-types/:id
     * Update a resource type.
     */
    updateResourceType: async (id: number, data: UpdateResourceTypeRequest): Promise<ResourceType> => {
        const response = await axiosInstance.patch<ResourceType>(`/resource-types/${id}`, data)
        return response.data
    },

    /**
     * DELETE /resource-types/:id
     * Delete a resource type.
     */
    deleteResourceType: async (id: number): Promise<MessageResponse> => {
        const response = await axiosInstance.delete<MessageResponse>(`/resource-types/${id}`)
        return response.data
    },
}
