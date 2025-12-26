import axiosInstance from "./axios-instance"
import type {
    ResourceWiseBookingReport,
    ResourceTypeUsageReport,
    MaintenanceHistoryReport,
    MonthlyBookingsReport,
} from "@/types"

/**
 * Reports API - matches API_ENDPOINTS.md Section 11
 * Note: All report endpoints require admin role.
 */
export const reportsApi = {
    /**
     * GET /reports/resource-wise-bookings
     * Get booking statistics grouped by resource.
     */
    getResourceWiseBookings: async (): Promise<ResourceWiseBookingReport[]> => {
        const response = await axiosInstance.get<ResourceWiseBookingReport[]>("/reports/resource-wise-bookings")
        return response.data
    },

    /**
     * GET /reports/resource-type-usage
     * Get usage statistics grouped by resource type.
     */
    getResourceTypeUsage: async (): Promise<ResourceTypeUsageReport[]> => {
        const response = await axiosInstance.get<ResourceTypeUsageReport[]>("/reports/resource-type-usage")
        return response.data
    },

    /**
     * GET /reports/maintenance-history
     * Get maintenance history summary.
     */
    getMaintenanceHistory: async (): Promise<MaintenanceHistoryReport[]> => {
        const response = await axiosInstance.get<MaintenanceHistoryReport[]>("/reports/maintenance-history")
        return response.data
    },

    /**
     * GET /reports/monthly-bookings
     * Get monthly booking summary.
     */
    getMonthlyBookings: async (): Promise<MonthlyBookingsReport[]> => {
        const response = await axiosInstance.get<MonthlyBookingsReport[]>("/reports/monthly-bookings")
        return response.data
    },
}
