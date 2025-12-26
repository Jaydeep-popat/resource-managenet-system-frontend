"use client"

import { use } from "react"
import { ProtectedRoute } from "@/components/ProtectedRoute"
import { Navbar } from "@/components/Navbar"
import { useResource } from "@/hooks/useResources"
import { useResourceBookings } from "@/hooks/useBookings"
import { BookingForm } from "@/components/BookingForm"
import { BookingList } from "@/components/BookingList"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ResourceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  // Convert string param to number for API calls
  const resourceId = parseInt(id, 10)

  return (
    <ProtectedRoute>
      <ResourceDetailContent resourceId={resourceId} />
    </ProtectedRoute>
  )
}

function ResourceDetailContent({ resourceId }: { resourceId: number }) {
  const { resource, isLoading: resourceLoading } = useResource(resourceId)
  const { bookings, isLoading: bookingsLoading, refresh } = useResourceBookings(resourceId)

  if (resourceLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-7xl p-6">
          <div className="border-4 border-black bg-secondary p-8 text-center">
            <p className="font-mono text-lg font-bold">Loading resource...</p>
          </div>
        </main>
      </div>
    )
  }

  if (!resource) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-7xl p-6">
          <div className="border-4 border-black bg-primary p-8 text-center">
            <p className="font-mono text-lg font-bold text-primary-foreground">Resource not found</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl p-6">
        <Link href="/resources">
          <Button variant="outline" className="mb-4 font-bold bg-transparent">
            ← Back to Resources
          </Button>
        </Link>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-4 border-black shadow-md">
            <CardHeader className="border-b-4 border-black bg-secondary">
              <CardTitle className="font-mono text-2xl font-black">{resource.resourceName}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="space-y-2">
                <span className="bg-black px-3 py-1 font-mono text-sm text-white uppercase">
                  {resource.resourceType?.typeName}
                </span>
              </div>
              <div className="border-4 border-black bg-muted p-4">
                <p className="font-mono">
                  <strong>Building:</strong> {resource.building?.buildingName}
                </p>
                <p className="font-mono">
                  <strong>Floor:</strong> {resource.floorNumber}
                </p>
                <p className="font-mono">
                  <strong>Capacity:</strong> {resource.capacity || "N/A"} people
                </p>
                {resource.description && (
                  <p className="font-mono mt-2">
                    <strong>Description:</strong> {resource.description}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-4 border-black shadow-md">
            <CardHeader className="border-b-4 border-black bg-primary">
              <CardTitle className="font-mono text-xl font-black text-primary-foreground">Book This Resource</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <BookingForm resourceId={resourceId} onSuccess={refresh} />
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 border-4 border-black shadow-md">
          <CardHeader className="border-b-4 border-black bg-accent">
            <CardTitle className="font-mono text-xl font-black text-accent-foreground">Existing Bookings</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {bookingsLoading ? (
              <p className="font-mono">Loading bookings...</p>
            ) : (
              <BookingList bookings={bookings} onUpdate={refresh} />
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
