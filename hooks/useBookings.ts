"use client"

import useSWR from "swr"
import { bookingsApi } from "@/lib/api"
import type { Booking } from "@/types"

export function useMyBookings() {
  const { data, error, isLoading, mutate } = useSWR<Booking[]>("my-bookings", () => bookingsApi.getMyBookings())

  return {
    bookings: data || [],
    isLoading,
    error,
    refresh: mutate,
  }
}

export function useAllBookings() {
  const { data, error, isLoading, mutate } = useSWR<Booking[]>("all-bookings", () => bookingsApi.getAllBookings())

  return {
    bookings: data || [],
    isLoading,
    error,
    refresh: mutate,
  }
}

export function useResourceBookings(resourceId: number) {
  const { data, error, isLoading, mutate } = useSWR<Booking[]>(
    resourceId ? `bookings-${resourceId}` : null,
    () => bookingsApi.getBookingsByResource(resourceId),
  )

  return {
    bookings: data || [],
    isLoading,
    error,
    refresh: mutate,
  }
}

export function useBooking(id: number) {
  const { data, error, isLoading, mutate } = useSWR<Booking>(
    id ? `booking-${id}` : null,
    () => bookingsApi.getBookingById(id),
  )

  return {
    booking: data,
    isLoading,
    error,
    refresh: mutate,
  }
}
