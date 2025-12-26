import axiosInstance from "./axios-instance"
import type { Shelf, CreateShelfRequest } from "@/types"

/**
 * Shelves API - matches API_ENDPOINTS.md Section 8
 * Shelves are storage units within cupboards.
 */
export const shelvesApi = {
    /**
     * POST /shelves
     * Create a new shelf in a cupboard.
     */
    createShelf: async (data: CreateShelfRequest): Promise<Shelf> => {
        const response = await axiosInstance.post<Shelf>("/shelves", data)
        return response.data
    },

    /**
     * GET /shelves/cupboard/:cupboardId
     * Get all shelves in a specific cupboard.
     */
    getShelvesByCupboard: async (cupboardId: number): Promise<Shelf[]> => {
        const response = await axiosInstance.get<Shelf[]>(`/shelves/cupboard/${cupboardId}`)
        return response.data
    },
}
