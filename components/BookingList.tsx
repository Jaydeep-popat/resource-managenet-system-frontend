"use client"

import type { Booking, BookingStatus } from "@/types"
import { Button } from "@/components/ui/button"
import { bookingsApi } from "@/lib/api"
import { useAuth } from "@/context/AuthContext"

interface BookingListProps {
  bookings: Booking[]
  onUpdate?: () => void
  showActions?: boolean
}

const statusColors: Record<BookingStatus, string> = {
  pending: "bg-secondary text-secondary-foreground",
  approved: "bg-green-400 text-black",
  rejected: "bg-primary text-primary-foreground",
  cancelled: "bg-muted text-muted-foreground",
}

export function BookingList({ bookings, onUpdate, showActions = false }: BookingListProps) {
  const { user } = useAuth()
  const canApprove = user?.role === "admin" || user?.role === "approver"

  const handleApprove = async (id: number) => {
    await bookingsApi.approveBooking(id)
    onUpdate?.()
  }

  const handleReject = async (id: number) => {
    await bookingsApi.rejectBooking(id)
    onUpdate?.()
  }

  const handleCancel = async (id: number) => {
    await bookingsApi.cancelBooking(id)
    onUpdate?.()
  }

  if (bookings.length === 0) {
    return (
      <div className="border-4 border-black bg-muted p-8 text-center">
        <p className="font-mono text-lg font-bold">No bookings found</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <div
          key={booking.bookingId}
          className="flex items-center justify-between border-4 border-black bg-white p-4 shadow-sm"
        >
          <div className="space-y-1">
            <p className="font-mono font-bold">{booking.resource?.resourceName || `Resource ${booking.resourceId}`}</p>
            <p className="font-mono text-sm">
              {new Date(booking.startDatetime).toLocaleString()} - {new Date(booking.endDatetime).toLocaleString()}
            </p>
            <span
              className={`inline-block px-2 py-0.5 font-mono text-xs font-bold uppercase ${statusColors[booking.status]}`}
            >
              {booking.status}
            </span>
          </div>
          {showActions && booking.status === "pending" && (
            <div className="flex gap-2">
              {canApprove && (
                <>
                  <Button onClick={() => handleApprove(booking.bookingId)} size="sm" className="font-bold">
                    Approve
                  </Button>
                  <Button
                    onClick={() => handleReject(booking.bookingId)}
                    size="sm"
                    variant="destructive"
                    className="font-bold"
                  >
                    Reject
                  </Button>
                </>
              )}
              <Button onClick={() => handleCancel(booking.bookingId)} size="sm" variant="outline" className="font-bold">
                Cancel
              </Button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
