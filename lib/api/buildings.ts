import axiosInstance from "./axios-instance"
import type {
    Building,
    CreateBuildingRequest,
    UpdateBuildingRequest,
    MessageResponse,
} from "@/types"

/**
 * Buildings API - matches API_ENDPOINTS.md Section 3
 */
export const buildingsApi = {
    /**
     * POST /buildings
     * Create a new building.
     * Requires admin role.
     */
    createBuilding: async (data: CreateBuildingRequest): Promise<Building> => {
        const response = await axiosInstance.post<Building>("/buildings", data)
        return response.data
    },

    /**
     * GET /buildings
     * Get all buildings.
     */
    getAllBuildings: async (): Promise<Building[]> => {
        const response = await axiosInstance.get<Building[]>("/buildings")
        return response.data
    },

    /**
     * GET /buildings/:id
     * Get a single building by ID.
     */
    getBuildingById: async (id: number): Promise<Building> => {
        const response = await axiosInstance.get<Building>(`/buildings/${id}`)
        return response.data
    },

    /**
     * PATCH /buildings/:id
     * Update a building.
     */
    updateBuilding: async (id: number, data: UpdateBuildingRequest): Promise<Building> => {
        const response = await axiosInstance.patch<Building>(`/buildings/${id}`, data)
        return response.data
    },

    /**
     * DELETE /buildings/:id
     * Delete a building.
     */
    deleteBuilding: async (id: number): Promise<MessageResponse> => {
        const response = await axiosInstance.delete<MessageResponse>(`/buildings/${id}`)
        return response.data
    },
}
