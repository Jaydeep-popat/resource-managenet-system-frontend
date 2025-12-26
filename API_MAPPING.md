# RMS Frontend-Backend API Mapping

This document provides a complete mapping between frontend API functions and backend endpoints.

## API Service Files

| API File | Backend Module | Endpoints |
|----------|----------------|-----------|
| `auth.ts` | Authentication | 5 |
| `users.ts` | Users | 5 |
| `buildings.ts` | Buildings | 5 |
| `resource-types.ts` | Resource Types | 5 |
| `resources.ts` | Resources | 6 |
| `facilities.ts` | Facilities | 2 |
| `cupboards.ts` | Cupboards | 2 |
| `shelves.ts` | Shelves | 2 |
| `maintenance.ts` | Maintenance | 7 |
| `bookings.ts` | Bookings | 10 |
| `reports.ts` | Reports | 4 |

**Total: 53 endpoints** (matches API_ENDPOINTS.md)

---

## Detailed Mapping

### 1. Authentication (`auth.ts`)

| Frontend Function | HTTP Method | Backend Endpoint |
|-------------------|-------------|------------------|
| `authApi.login(email, password)` | POST | `/auth/login` |
| `authApi.register(name, email, password)` | POST | `/auth/register` |
| `authApi.logout()` | POST | `/auth/logout` |
| `authApi.refreshToken()` | POST | `/auth/refresh` |
| `authApi.getProfile()` | GET | `/auth/me` |

### 2. Users (`users.ts`)

| Frontend Function | HTTP Method | Backend Endpoint |
|-------------------|-------------|------------------|
| `usersApi.createUser(data)` | POST | `/users` |
| `usersApi.getAllUsers()` | GET | `/users` |
| `usersApi.getUserById(id)` | GET | `/users/:id` |
| `usersApi.updateUser(id, data)` | PATCH | `/users/:id` |
| `usersApi.deleteUser(id)` | DELETE | `/users/:id` |

### 3. Buildings (`buildings.ts`)

| Frontend Function | HTTP Method | Backend Endpoint |
|-------------------|-------------|------------------|
| `buildingsApi.createBuilding(data)` | POST | `/buildings` |
| `buildingsApi.getAllBuildings()` | GET | `/buildings` |
| `buildingsApi.getBuildingById(id)` | GET | `/buildings/:id` |
| `buildingsApi.updateBuilding(id, data)` | PATCH | `/buildings/:id` |
| `buildingsApi.deleteBuilding(id)` | DELETE | `/buildings/:id` |

### 4. Resource Types (`resource-types.ts`)

| Frontend Function | HTTP Method | Backend Endpoint |
|-------------------|-------------|------------------|
| `resourceTypesApi.createResourceType(data)` | POST | `/resource-types` |
| `resourceTypesApi.getAllResourceTypes()` | GET | `/resource-types` |
| `resourceTypesApi.getResourceTypeById(id)` | GET | `/resource-types/:id` |
| `resourceTypesApi.updateResourceType(id, data)` | PATCH | `/resource-types/:id` |
| `resourceTypesApi.deleteResourceType(id)` | DELETE | `/resource-types/:id` |

### 5. Resources (`resources.ts`)

| Frontend Function | HTTP Method | Backend Endpoint |
|-------------------|-------------|------------------|
| `resourcesApi.createResource(data)` | POST | `/resources` |
| `resourcesApi.getResources()` | GET | `/resources` |
| `resourcesApi.getResourcesByBuilding(buildingId)` | GET | `/resources/building/:buildingId` |
| `resourcesApi.getResourceById(id)` | GET | `/resources/:id` |
| `resourcesApi.updateResource(id, data)` | PATCH | `/resources/:id` |
| `resourcesApi.deleteResource(id)` | DELETE | `/resources/:id` |

### 6. Facilities (`facilities.ts`)

| Frontend Function | HTTP Method | Backend Endpoint |
|-------------------|-------------|------------------|
| `facilitiesApi.createFacility(data)` | POST | `/facilities` |
| `facilitiesApi.getFacilitiesByResource(resourceId)` | GET | `/facilities/resource/:resourceId` |

### 7. Cupboards (`cupboards.ts`)

| Frontend Function | HTTP Method | Backend Endpoint |
|-------------------|-------------|------------------|
| `cupboardsApi.createCupboard(data)` | POST | `/cupboards` |
| `cupboardsApi.getCupboardsByResource(resourceId)` | GET | `/cupboards/resource/:resourceId` |

### 8. Shelves (`shelves.ts`)

| Frontend Function | HTTP Method | Backend Endpoint |
|-------------------|-------------|------------------|
| `shelvesApi.createShelf(data)` | POST | `/shelves` |
| `shelvesApi.getShelvesByCupboard(cupboardId)` | GET | `/shelves/cupboard/:cupboardId` |

### 9. Maintenance (`maintenance.ts`)

| Frontend Function | HTTP Method | Backend Endpoint |
|-------------------|-------------|------------------|
| `maintenanceApi.createMaintenance(data)` | POST | `/maintenance` |
| `maintenanceApi.getAllMaintenance()` | GET | `/maintenance` |
| `maintenanceApi.getMaintenanceByResource(resourceId)` | GET | `/maintenance/resource/:resourceId` |
| `maintenanceApi.getMaintenanceById(id)` | GET | `/maintenance/:id` |
| `maintenanceApi.updateMaintenanceStatus(id, data)` | PATCH | `/maintenance/:id/status` |
| `maintenanceApi.updateMaintenance(id, data)` | PATCH | `/maintenance/:id` |
| `maintenanceApi.deleteMaintenance(id)` | DELETE | `/maintenance/:id` |

### 10. Bookings (`bookings.ts`)

| Frontend Function | HTTP Method | Backend Endpoint |
|-------------------|-------------|------------------|
| `bookingsApi.createBooking(resourceId, start, end)` | POST | `/bookings` |
| `bookingsApi.getMyBookings()` | GET | `/bookings/my` |
| `bookingsApi.getBookingsByResource(resourceId)` | GET | `/bookings/resource/:resourceId` |
| `bookingsApi.getAllBookings()` | GET | `/bookings` |
| `bookingsApi.getBookingById(id)` | GET | `/bookings/:id` |
| `bookingsApi.approveBooking(id)` | PATCH | `/bookings/:id/approve` |
| `bookingsApi.rejectBooking(id)` | PATCH | `/bookings/:id/reject` |
| `bookingsApi.cancelBooking(id)` | PATCH | `/bookings/:id/cancel` |
| `bookingsApi.updateBooking(id, data)` | PATCH | `/bookings/:id` |
| `bookingsApi.deleteBooking(id)` | DELETE | `/bookings/:id` |

### 11. Reports (`reports.ts`)

| Frontend Function | HTTP Method | Backend Endpoint |
|-------------------|-------------|------------------|
| `reportsApi.getResourceWiseBookings()` | GET | `/reports/resource-wise-bookings` |
| `reportsApi.getResourceTypeUsage()` | GET | `/reports/resource-type-usage` |
| `reportsApi.getMaintenanceHistory()` | GET | `/reports/maintenance-history` |
| `reportsApi.getMonthlyBookings()` | GET | `/reports/monthly-bookings` |

---

## React Hooks Mapping

| Hook | API Function(s) Used |
|------|---------------------|
| `useResources()` | `resourcesApi.getResources()` |
| `useResource(id)` | `resourcesApi.getResourceById(id)` |
| `useResourcesByBuilding(id)` | `resourcesApi.getResourcesByBuilding(id)` |
| `useResourceTypes()` | `resourceTypesApi.getAllResourceTypes()` |
| `useResourceType(id)` | `resourceTypesApi.getResourceTypeById(id)` |
| `useBuildings()` | `buildingsApi.getAllBuildings()` |
| `useBuilding(id)` | `buildingsApi.getBuildingById(id)` |
| `useMyBookings()` | `bookingsApi.getMyBookings()` |
| `useAllBookings()` | `bookingsApi.getAllBookings()` |
| `useResourceBookings(id)` | `bookingsApi.getBookingsByResource(id)` |
| `useBooking(id)` | `bookingsApi.getBookingById(id)` |
| `useAllMaintenance()` | `maintenanceApi.getAllMaintenance()` |
| `useResourceMaintenance(id)` | `maintenanceApi.getMaintenanceByResource(id)` |
| `useMaintenance(id)` | `maintenanceApi.getMaintenanceById(id)` |
| `useUsers()` | `usersApi.getAllUsers()` |
| `useUser(id)` | `usersApi.getUserById(id)` |
| `useFacilities(resourceId)` | `facilitiesApi.getFacilitiesByResource(resourceId)` |
| `useCupboards(resourceId)` | `cupboardsApi.getCupboardsByResource(resourceId)` |
| `useShelves(cupboardId)` | `shelvesApi.getShelvesByCupboard(cupboardId)` |
| `useResourceWiseBookings()` | `reportsApi.getResourceWiseBookings()` |
| `useResourceTypeUsage()` | `reportsApi.getResourceTypeUsage()` |
| `useMaintenanceHistoryReport()` | `reportsApi.getMaintenanceHistory()` |
| `useMonthlyBookings()` | `reportsApi.getMonthlyBookings()` |

---

## Key Configuration

### Base URL
```typescript
// lib/api/config.ts
export const API_CONFIG = {
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
}
```

### Authentication
- All API calls use `withCredentials: true` for cookie-based authentication
- 401 errors trigger automatic token refresh via `/auth/refresh`
- If refresh fails, user is redirected to `/login`

---

## Type Definitions

All types are defined in `types/index.ts` and match the API_ENDPOINTS.md response structures exactly.

### Important Notes
1. All IDs are numbers (not strings) as per backend
2. `ApiError.message` can be either `string` or `string[]`
3. Date fields use ISO 8601 format (e.g., "2025-02-01T10:00:00")
4. Status enums match backend exactly (e.g., "pending", "approved", "rejected", "cancelled")
