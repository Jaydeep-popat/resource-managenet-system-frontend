// =============================================================================
// API EXPORTS - Centralized API service layer
// =============================================================================

// Core
export { API_CONFIG } from "./config"
export { default as axiosInstance } from "./axios-instance"

// API Services (matching API_ENDPOINTS.md)
export { authApi } from "./auth"                     // Section 1: Authentication
export { usersApi } from "./users"                   // Section 2: Users
export { buildingsApi } from "./buildings"           // Section 3: Buildings
export { resourceTypesApi } from "./resource-types"  // Section 4: Resource Types
export { resourcesApi } from "./resources"           // Section 5: Resources
export { facilitiesApi } from "./facilities"         // Section 6: Facilities
export { cupboardsApi } from "./cupboards"           // Section 7: Cupboards
export { shelvesApi } from "./shelves"               // Section 8: Shelves
export { maintenanceApi } from "./maintenance"       // Section 9: Maintenance
export { bookingsApi } from "./bookings"             // Section 10: Bookings
export { reportsApi } from "./reports"               // Section 11: Reports
