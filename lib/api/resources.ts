import axiosInstance from "./axios-instance"
import type {
  Resource,
  CreateResourceRequest,
  UpdateResourceRequest,
  MessageResponse,
} from "@/types"

/**
 * Resources API - matches API_ENDPOINTS.md Section 5
 */
export const resourcesApi = {
  /**
   * POST /resources
   * Create a new resource.
   * Requires admin role.
   */
  createResource: async (data: CreateResourceRequest): Promise<Resource> => {
    const response = await axiosInstance.post<Resource>("/resources", data)
    return response.data
  },

  /**
   * GET /resources
   * Get all resources with relations.
   */
  getResources: async (): Promise<Resource[]> => {
    const response = await axiosInstance.get<Resource[]>("/resources")
    return response.data
  },

  /**
   * GET /resources/building/:buildingId
   * Get all resources in a specific building.
   */
  getResourcesByBuilding: async (buildingId: number): Promise<Resource[]> => {
    const response = await axiosInstance.get<Resource[]>(`/resources/building/${buildingId}`)
    return response.data
  },

  /**
   * GET /resources/:id
   * Get a single resource by ID.
   */
  getResourceById: async (id: number): Promise<Resource> => {
    const response = await axiosInstance.get<Resource>(`/resources/${id}`)
    return response.data
  },

  /**
   * PATCH /resources/:id
   * Update a resource.
   */
  updateResource: async (id: number, data: UpdateResourceRequest): Promise<Resource> => {
    const response = await axiosInstance.patch<Resource>(`/resources/${id}`, data)
    return response.data
  },

  /**
   * DELETE /resources/:id
   * Delete a resource.
   */
  deleteResource: async (id: number): Promise<MessageResponse> => {
    const response = await axiosInstance.delete<MessageResponse>(`/resources/${id}`)
    return response.data
  },
}
