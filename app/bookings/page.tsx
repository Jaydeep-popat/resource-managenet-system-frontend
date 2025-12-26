"use client"

import Link from "next/link"
import { ProtectedRoute } from "@/components/ProtectedRoute"
import { Navbar } from "@/components/Navbar"
import { useMyBookings } from "@/hooks/useBookings"
import { BookingList } from "@/components/BookingList"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlusCircle, Calendar, Loader2 } from "lucide-react"

export default function BookingsPage() {
  return (
    <ProtectedRoute>
      <BookingsContent />
    </ProtectedRoute>
  )
}

function BookingsContent() {
  const { bookings, isLoading, refresh } = useMyBookings()

  // Ensure array for safety
  const bookingsArray = Array.isArray(bookings) ? bookings : []

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navbar />
      <main className="mx-auto max-w-7xl p-6">
        {/* Page Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent flex items-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
              My Bookings
            </h1>
            <p className="mt-2 text-muted-foreground">
              View and manage your resource bookings.
            </p>
          </div>
          <Link href="/bookings/new">
            <Button className="gap-2 h-11 px-6 shadow-lg hover:shadow-xl transition-all">
              <PlusCircle className="h-5 w-5" />
              New Booking
            </Button>
          </Link>
        </div>

        {/* Bookings Card */}
        <Card className="shadow-lg border-0 bg-card/50 backdrop-blur-sm">
          <CardHeader className="border-b bg-muted/30">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">All Bookings</CardTitle>
              <span className="text-sm text-muted-foreground">
                {bookingsArray.length} booking{bookingsArray.length !== 1 ? 's' : ''} total
              </span>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">Loading your bookings...</p>
              </div>
            ) : bookingsArray.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Calendar className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground font-medium">No Bookings Yet</p>
                <p className="text-muted-foreground text-sm mt-1 mb-4">
                  You haven't made any bookings yet. Create your first one!
                </p>
                <Link href="/bookings/new">
                  <Button className="gap-2">
                    <PlusCircle className="h-4 w-4" />
                    Create Your First Booking
                  </Button>
                </Link>
              </div>
            ) : (
              <BookingList bookings={bookingsArray} onUpdate={refresh} showActions />
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
