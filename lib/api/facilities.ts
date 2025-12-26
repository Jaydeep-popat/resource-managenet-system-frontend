import axiosInstance from "./axios-instance"
import type { Facility, CreateFacilityRequest } from "@/types"

/**
 * Facilities API - matches API_ENDPOINTS.md Section 6
 * Facilities are amenities/features available in resources (e.g., projector, whiteboard, AC).
 */
export const facilitiesApi = {
    /**
     * POST /facilities
     * Create a new facility for a resource.
     */
    createFacility: async (data: CreateFacilityRequest): Promise<Facility> => {
        const response = await axiosInstance.post<Facility>("/facilities", data)
        return response.data
    },

    /**
     * GET /facilities/resource/:resourceId
     * Get all facilities for a specific resource.
     */
    getFacilitiesByResource: async (resourceId: number): Promise<Facility[]> => {
        const response = await axiosInstance.get<Facility[]>(`/facilities/resource/${resourceId}`)
        return response.data
    },
}
