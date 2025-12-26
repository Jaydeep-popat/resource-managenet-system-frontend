"use client"

import { ProtectedRoute } from "@/components/ProtectedRoute"
import { Navbar } from "@/components/Navbar"
import { useAllBookings } from "@/hooks/useBookings"
import { useResources } from "@/hooks/useResources"
import { BookingList } from "@/components/BookingList"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminPage() {
  return (
    <ProtectedRoute allowedRoles={["admin", "approver"]}>
      <AdminContent />
    </ProtectedRoute>
  )
}

function AdminContent() {
  const { bookings, isLoading: bookingsLoading, refresh } = useAllBookings()
  const { resources, isLoading: resourcesLoading } = useResources()

  const pendingBookings = bookings.filter((b) => b.status === "pending")

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl p-6">
        <div className="mb-8 border-4 border-black bg-black p-6 shadow-md">
          <h1 className="font-mono text-3xl font-black text-white">Admin Panel</h1>
          <p className="mt-2 font-mono text-white">Manage resources and approve bookings.</p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Card className="border-4 border-black shadow-md">
            <CardContent className="p-6">
              <p className="font-mono text-sm text-muted-foreground">Total Resources</p>
              <p className="font-mono text-4xl font-black">{resourcesLoading ? "..." : resources.length}</p>
            </CardContent>
          </Card>
          <Card className="border-4 border-black shadow-md">
            <CardContent className="p-6">
              <p className="font-mono text-sm text-muted-foreground">Total Bookings</p>
              <p className="font-mono text-4xl font-black">{bookingsLoading ? "..." : bookings.length}</p>
            </CardContent>
          </Card>
          <Card className="border-4 border-black bg-secondary shadow-md">
            <CardContent className="p-6">
              <p className="font-mono text-sm">Pending Approval</p>
              <p className="font-mono text-4xl font-black">{bookingsLoading ? "..." : pendingBookings.length}</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-4 border-black shadow-md">
          <CardHeader className="border-b-4 border-black bg-primary">
            <CardTitle className="font-mono text-xl font-black text-primary-foreground">Pending Bookings</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {bookingsLoading ? (
              <p className="font-mono">Loading bookings...</p>
            ) : (
              <BookingList bookings={pendingBookings} onUpdate={refresh} showActions />
            )}
          </CardContent>
        </Card>

        <Card className="mt-6 border-4 border-black shadow-md">
          <CardHeader className="border-b-4 border-black bg-accent">
            <CardTitle className="font-mono text-xl font-black text-accent-foreground">All Bookings</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {bookingsLoading ? (
              <p className="font-mono">Loading bookings...</p>
            ) : (
              <BookingList bookings={bookings} onUpdate={refresh} showActions />
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
