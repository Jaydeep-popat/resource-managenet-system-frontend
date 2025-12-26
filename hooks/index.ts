// =============================================================================
// HOOKS EXPORTS - Centralized hooks for data fetching
// =============================================================================

// Core hooks
export { useApi } from "./useApi"

// Auth/User hooks
export { useUsers, useUser } from "./useUsers"

// Resource hooks
export { useResources, useResource, useResourcesByBuilding } from "./useResources"
export { useResourceTypes, useResourceType } from "./useResourceTypes"
export { useBuildings, useBuilding } from "./useBuildings"

// Booking hooks
export { useMyBookings, useAllBookings, useResourceBookings, useBooking } from "./useBookings"

// Maintenance hooks
export { useAllMaintenance, useResourceMaintenance, useMaintenance } from "./useMaintenance"

// Storage hooks (facilities, cupboards, shelves)
export { useFacilities, useCupboards, useShelves } from "./useStorage"

// Report hooks (admin only)
export {
    useResourceWiseBookings,
    useResourceTypeUsage,
    useMaintenanceHistoryReport,
    useMonthlyBookings,
} from "./useReports"
