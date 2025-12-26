// =============================================================================
// TYPE DEFINITIONS - Matching API_ENDPOINTS.md exactly
// =============================================================================

// User Types
export interface User {
  userId: number
  name: string
  email: string
  role: "admin" | "approver" | "user"
  createdAt: string
}

export interface CreateUserRequest {
  name: string
  email: string
  password: string
  role?: "admin" | "approver" | "user"
}

export interface UpdateUserRequest {
  name?: string
  email?: string
  password?: string
  role?: "admin" | "approver" | "user"
}

// Auth Types
export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  accessToken: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export interface RegisterResponse {
  userId: number
  name: string
  email: string
  role: "user"
  createdAt: string
}

export interface RefreshResponse {
  accessToken: string
}

export interface LogoutResponse {
  message: string
}

// Building Types
export interface Building {
  buildingId: number
  buildingName: string
  buildingNumber: string
  totalFloors: number
  createdAt: string
}

export interface CreateBuildingRequest {
  buildingName: string
  buildingNumber: string
  totalFloors: number
}

export interface UpdateBuildingRequest {
  buildingName?: string
  buildingNumber?: string
  totalFloors?: number
}

// Resource Type Types
export interface ResourceType {
  resourceTypeId: number
  typeName: string
  createdAt: string
}

export interface CreateResourceTypeRequest {
  typeName: string
}

export interface UpdateResourceTypeRequest {
  typeName?: string
}

// Resource Types
export interface Resource {
  resourceId: number
  resourceName: string
  resourceTypeId?: number
  buildingId?: number
  floorNumber: number
  capacity?: number
  description?: string
  createdAt: string
  resourceType?: {
    resourceTypeId: number
    typeName: string
  }
  building?: {
    buildingId: number
    buildingName: string
    buildingNumber?: string
  }
}

export interface CreateResourceRequest {
  resourceName: string
  resourceTypeId: number
  buildingId: number
  floorNumber: number
  capacity?: number
  description?: string
}

export interface UpdateResourceRequest {
  resourceName?: string
  capacity?: number
  description?: string
}

// Facility Types
export interface Facility {
  facilityId: number
  resourceId: number
  facilityName: string
  details?: string
  createdAt: string
}

export interface CreateFacilityRequest {
  resource_id: number
  facility_name: string
  details?: string
}

// Cupboard Types
export interface Cupboard {
  cupboardId: number
  resourceId: number
  cupboardName: string
  totalShelves: number
  createdAt: string
}

export interface CreateCupboardRequest {
  resourceId: number
  cupboardName: string
  totalShelves: number
}

// Shelf Types
export interface Shelf {
  shelfId: number
  cupboardId: number
  shelfNumber: number
  capacity: number
  description?: string
  createdAt: string
}

export interface CreateShelfRequest {
  cupboardId: number
  shelfNumber: number
  capacity: number
  description?: string
}

// Maintenance Types
export type MaintenanceStatus = "scheduled" | "in_progress" | "completed" | "cancelled"

export interface Maintenance {
  maintenanceId: number
  resourceId: number
  maintenanceType: string
  scheduledDate: string
  status: MaintenanceStatus
  notes?: string
  createdAt: string
  resource?: {
    resourceId: number
    resourceName: string
  }
}

export interface CreateMaintenanceRequest {
  resourceId: number
  maintenanceType: string
  scheduledDate: string
  status?: MaintenanceStatus
  notes?: string
}

export interface UpdateMaintenanceRequest {
  maintenanceType?: string
  scheduledDate?: string
  notes?: string
}

export interface UpdateMaintenanceStatusRequest {
  status: MaintenanceStatus
}

// Booking Types
export type BookingStatus = "pending" | "approved" | "rejected" | "cancelled"

export interface Booking {
  bookingId: number
  resourceId: number
  userId: number
  startDatetime: string
  endDatetime: string
  status: BookingStatus
  approverId: number | null
  createdAt: string
  resource?: {
    resourceId: number
    resourceName: string
  }
  user?: {
    userId: number
    name: string
    email?: string
  }
}

export interface CreateBookingRequest {
  resourceId: number
  startDatetime: string
  endDatetime: string
}

export interface UpdateBookingRequest {
  startDatetime?: string
  endDatetime?: string
}

// Report Types
export interface ResourceWiseBookingReport {
  resourceId: number
  resourceName: string
  totalBookings: number
  approvedBookings: number
  pendingBookings: number
  rejectedBookings: number
}

export interface ResourceTypeUsageReport {
  resourceTypeId: number
  typeName: string
  totalResources: number
  totalBookings: number
}

export interface MaintenanceHistoryReport {
  resourceId: number
  resourceName: string
  totalMaintenance: number
  completedMaintenance: number
  scheduledMaintenance: number
  lastMaintenanceDate: string | null
}

export interface MonthlyBookingsReport {
  month: string
  totalBookings: number
  approvedBookings: number
  rejectedBookings: number
  cancelledBookings: number
}

// API Error Types
export interface ApiError {
  statusCode: number
  message: string | string[]
  error?: string
}

// Message Response (for delete operations)
export interface MessageResponse {
  message: string
}
