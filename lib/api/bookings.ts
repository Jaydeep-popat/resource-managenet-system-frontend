import axiosInstance from "./axios-instance"
import type {
  Booking,
  CreateBookingRequest,
  UpdateBookingRequest,
  MessageResponse,
} from "@/types"

/**
 * Bookings API - matches API_ENDPOINTS.md Section 10
 */
export const bookingsApi = {
  /**
   * POST /bookings
   * Create a new booking.
   */
  createBooking: async (resourceId: number, startDatetime: string, endDatetime: string): Promise<Booking> => {
    const response = await axiosInstance.post<Booking>("/bookings", {
      resourceId,
      startDatetime,
      endDatetime,
    } as CreateBookingRequest)
    return response.data
  },

  /**
   * GET /bookings/my
   * Get current user's bookings.
   */
  getMyBookings: async (): Promise<Booking[]> => {
    const response = await axiosInstance.get<Booking[]>("/bookings/my")
    return response.data
  },

  /**
   * GET /bookings/resource/:resourceId
   * Get all bookings for a specific resource.
   */
  getBookingsByResource: async (resourceId: number): Promise<Booking[]> => {
    const response = await axiosInstance.get<Booking[]>(`/bookings/resource/${resourceId}`)
    return response.data
  },

  /**
   * GET /bookings
   * Get all bookings (admin view).
   */
  getAllBookings: async (): Promise<Booking[]> => {
    const response = await axiosInstance.get<Booking[]>("/bookings")
    return response.data
  },

  /**
   * GET /bookings/:id
   * Get a single booking by ID.
   */
  getBookingById: async (id: number): Promise<Booking> => {
    const response = await axiosInstance.get<Booking>(`/bookings/${id}`)
    return response.data
  },

  /**
   * PATCH /bookings/:id/approve
   * Approve a pending booking.
   * Requires admin or approver role.
   */
  approveBooking: async (id: number): Promise<Booking> => {
    const response = await axiosInstance.patch<Booking>(`/bookings/${id}/approve`)
    return response.data
  },

  /**
   * PATCH /bookings/:id/reject
   * Reject a pending booking.
   * Requires admin or approver role.
   */
  rejectBooking: async (id: number): Promise<Booking> => {
    const response = await axiosInstance.patch<Booking>(`/bookings/${id}/reject`)
    return response.data
  },

  /**
   * PATCH /bookings/:id/cancel
   * Cancel a booking (by the user who created it).
   */
  cancelBooking: async (id: number): Promise<Booking> => {
    const response = await axiosInstance.patch<Booking>(`/bookings/${id}/cancel`)
    return response.data
  },

  /**
   * PATCH /bookings/:id
   * Update a booking.
   */
  updateBooking: async (id: number, data: UpdateBookingRequest): Promise<Booking> => {
    const response = await axiosInstance.patch<Booking>(`/bookings/${id}`, data)
    return response.data
  },

  /**
   * DELETE /bookings/:id
   * Delete a booking.
   */
  deleteBooking: async (id: number): Promise<MessageResponse> => {
    const response = await axiosInstance.delete<MessageResponse>(`/bookings/${id}`)
    return response.data
  },
}
