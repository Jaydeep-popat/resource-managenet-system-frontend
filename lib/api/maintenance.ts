import axiosInstance from "./axios-instance"
import type {
    Maintenance,
    CreateMaintenanceRequest,
    UpdateMaintenanceRequest,
    UpdateMaintenanceStatusRequest,
    MessageResponse,
} from "@/types"

/**
 * Maintenance API - matches API_ENDPOINTS.md Section 9
 */
export const maintenanceApi = {
    /**
     * POST /maintenance
     * Create a new maintenance record.
     * Requires admin role.
     */
    createMaintenance: async (data: CreateMaintenanceRequest): Promise<Maintenance> => {
        const response = await axiosInstance.post<Maintenance>("/maintenance", data)
        return response.data
    },

    /**
     * GET /maintenance
     * Get all maintenance records.
     */
    getAllMaintenance: async (): Promise<Maintenance[]> => {
        const response = await axiosInstance.get<Maintenance[]>("/maintenance")
        return response.data
    },

    /**
     * GET /maintenance/resource/:resourceId
     * Get all maintenance records for a specific resource.
     */
    getMaintenanceByResource: async (resourceId: number): Promise<Maintenance[]> => {
        const response = await axiosInstance.get<Maintenance[]>(`/maintenance/resource/${resourceId}`)
        return response.data
    },

    /**
     * GET /maintenance/:id
     * Get a single maintenance record by ID.
     */
    getMaintenanceById: async (id: number): Promise<Maintenance> => {
        const response = await axiosInstance.get<Maintenance>(`/maintenance/${id}`)
        return response.data
    },

    /**
     * PATCH /maintenance/:id/status
     * Update maintenance status only.
     */
    updateMaintenanceStatus: async (id: number, data: UpdateMaintenanceStatusRequest): Promise<Maintenance> => {
        const response = await axiosInstance.patch<Maintenance>(`/maintenance/${id}/status`, data)
        return response.data
    },

    /**
     * PATCH /maintenance/:id
     * Update a maintenance record.
     */
    updateMaintenance: async (id: number, data: UpdateMaintenanceRequest): Promise<Maintenance> => {
        const response = await axiosInstance.patch<Maintenance>(`/maintenance/${id}`, data)
        return response.data
    },

    /**
     * DELETE /maintenance/:id
     * Delete a maintenance record.
     */
    deleteMaintenance: async (id: number): Promise<MessageResponse> => {
        const response = await axiosInstance.delete<MessageResponse>(`/maintenance/${id}`)
        return response.data
    },
}
