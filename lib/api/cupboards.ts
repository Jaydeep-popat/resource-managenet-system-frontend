import axiosInstance from "./axios-instance"
import type { Cupboard, CreateCupboardRequest } from "@/types"

/**
 * Cupboards API - matches API_ENDPOINTS.md Section 7
 * Cupboards are storage units within resources (typically in laboratories or storage rooms).
 */
export const cupboardsApi = {
    /**
     * POST /cupboards
     * Create a new cupboard in a resource.
     */
    createCupboard: async (data: CreateCupboardRequest): Promise<Cupboard> => {
        const response = await axiosInstance.post<Cupboard>("/cupboards", data)
        return response.data
    },

    /**
     * GET /cupboards/resource/:resourceId
     * Get all cupboards in a specific resource.
     */
    getCupboardsByResource: async (resourceId: number): Promise<Cupboard[]> => {
        const response = await axiosInstance.get<Cupboard[]>(`/cupboards/resource/${resourceId}`)
        return response.data
    },
}
