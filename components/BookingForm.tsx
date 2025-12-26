"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { bookingsApi } from "@/lib/api"
import { useApi } from "@/hooks/useApi"
import type { Booking } from "@/types"

interface BookingFormProps {
  resourceId: number
  onSuccess?: () => void
}

export function BookingForm({ resourceId, onSuccess }: BookingFormProps) {
  const [startDatetime, setStartDatetime] = useState("")
  const [endDatetime, setEndDatetime] = useState("")
  const { isLoading, error, execute } = useApi<Booking>()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await execute(() => bookingsApi.createBooking(resourceId, startDatetime, endDatetime))
      setStartDatetime("")
      setEndDatetime("")
      onSuccess?.()
    } catch {
      // Error handled by useApi
    }
  }

  // Get error message (handle both string and string[] types)
  const errorMessage = error?.message
    ? (typeof error.message === 'string' ? error.message : error.message.join(', '))
    : null

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="start" className="font-mono font-bold">
          Start Date & Time
        </Label>
        <Input
          id="start"
          type="datetime-local"
          value={startDatetime}
          onChange={(e) => setStartDatetime(e.target.value)}
          required
          className="border-4 border-black font-mono"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="end" className="font-mono font-bold">
          End Date & Time
        </Label>
        <Input
          id="end"
          type="datetime-local"
          value={endDatetime}
          onChange={(e) => setEndDatetime(e.target.value)}
          required
          className="border-4 border-black font-mono"
        />
      </div>
      {errorMessage && (
        <div className="border-4 border-black bg-primary p-3">
          <p className="font-mono text-sm text-primary-foreground">{errorMessage}</p>
        </div>
      )}
      <Button type="submit" disabled={isLoading} className="w-full font-bold">
        {isLoading ? "Booking..." : "Create Booking"}
      </Button>
    </form>
  )
}
