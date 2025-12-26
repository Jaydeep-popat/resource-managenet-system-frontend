"use client"

import { ProtectedRoute } from "@/components/ProtectedRoute"
import { useAuth } from "@/context/AuthContext"
import { useMyBookings, useAllBookings } from "@/hooks/useBookings"
import { useResources } from "@/hooks/useResources"
import { useAllMaintenance } from "@/hooks/useMaintenance"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { bookingsApi } from "@/lib/api"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Calendar,
  Building2,
  Wrench,
  Users,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight,
  LogOut,
  Settings,
  FileText,
  PlusCircle,
  Loader2
} from "lucide-react"

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}

function DashboardContent() {
  const { user, logout, isLoading } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.push("/login")
  }

  // Show loader while user data is loading
  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  // Render role-specific dashboard
  if (user.role === "admin") {
    return <AdminDashboard user={user} onLogout={handleLogout} />
  } else if (user.role === "approver") {
    return <ApproverDashboard user={user} onLogout={handleLogout} />
  } else {
    return <UserDashboard user={user} onLogout={handleLogout} />
  }
}

// =============================================================================
// SHARED COMPONENTS
// =============================================================================

interface DashboardLayoutProps {
  user: { name: string; role: string; email: string }
  onLogout: () => void
  children: React.ReactNode
  sidebarItems: { href: string; icon: React.ElementType; label: string; active?: boolean }[]
}

function DashboardLayout({ user, onLogout, children, sidebarItems }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Header */}
      <header className="sticky top-0 z-50 glass border-b border-border">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
              <LayoutDashboard className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              RMS
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">{user.name}</p>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${user.role === 'admin'
                ? 'bg-purple-100 text-purple-700'
                : user.role === 'approver'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-green-100 text-green-700'
                }`}>
                {(user.role || 'user').charAt(0).toUpperCase() + (user.role || 'user').slice(1)}
              </span>
            </div>
            <Button variant="ghost" size="sm" onClick={onLogout} className="text-muted-foreground hover:text-foreground">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="sticky top-16 h-[calc(100vh-4rem)] w-64 border-r border-border bg-card p-4 hidden lg:block">
          <nav className="space-y-2">
            {sidebarItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={item.active ? "default" : "ghost"}
                  className={`w-full justify-start ${item.active ? '' : 'hover:bg-secondary'}`}
                >
                  <item.icon className="mr-3 h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

interface StatCardProps {
  title: string
  value: number | string
  icon: React.ElementType
  color: string
  subtitle?: string
}

function StatCard({ title, value, icon: Icon, color, subtitle }: StatCardProps) {
  return (
    <Card className="border border-border hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
            {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
          </div>
          <div className={`h-12 w-12 rounded-xl ${color} flex items-center justify-center`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// =============================================================================
// ADMIN DASHBOARD
// =============================================================================

function AdminDashboard({ user, onLogout }: { user: { name: string; role: string; email: string }; onLogout: () => void }) {
  const { resources, isLoading: resourcesLoading } = useResources()
  const { bookings: allBookings, isLoading: bookingsLoading, refresh: refreshBookings } = useAllBookings()
  const { maintenance, isLoading: maintenanceLoading } = useAllMaintenance()

  // Ensure arrays even if API returns unexpected data
  const bookingsArray = Array.isArray(allBookings) ? allBookings : []
  const resourcesArray = Array.isArray(resources) ? resources : []
  const maintenanceArray = Array.isArray(maintenance) ? maintenance : []

  const pendingBookings = bookingsArray.filter(b => b.status === 'pending')
  const approvedBookings = bookingsArray.filter(b => b.status === 'approved')
  const pendingMaintenance = maintenanceArray.filter(m => m.status === 'pending' || m.status === 'in_progress')

  const isLoading = resourcesLoading || bookingsLoading || maintenanceLoading

  const sidebarItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", active: true },
    { href: "/resources", icon: Building2, label: "Resources" },
    { href: "/bookings", icon: Calendar, label: "Bookings" },
    { href: "/admin", icon: Settings, label: "Admin Panel" },
  ]

  const handleApprove = async (id: number) => {
    await bookingsApi.approveBooking(id)
    refreshBookings()
  }

  const handleReject = async (id: number) => {
    await bookingsApi.rejectBooking(id)
    refreshBookings()
  }

  return (
    <DashboardLayout user={user} onLogout={onLogout} sidebarItems={sidebarItems}>
      {/* Welcome Banner */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-primary to-purple-600 p-8 text-white">
        <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
        <p className="mt-2 opacity-90">Here&apos;s an overview of your resource management system.</p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <StatCard
              title="Total Resources"
              value={resourcesArray.length}
              icon={Building2}
              color="bg-blue-500"
            />
            <StatCard
              title="Total Bookings"
              value={bookingsArray.length}
              icon={Calendar}
              color="bg-green-500"
              subtitle={`${approvedBookings.length} approved`}
            />
            <StatCard
              title="Pending Approvals"
              value={pendingBookings.length}
              icon={Clock}
              color="bg-yellow-500"
            />
            <StatCard
              title="Maintenance Alerts"
              value={pendingMaintenance.length}
              icon={Wrench}
              color="bg-red-500"
            />
          </div>

          {/* Pending Approvals */}
          <Card className="mb-8">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-yellow-500" />
                  Pending Approvals
                </CardTitle>
                <Link href="/admin">
                  <Button variant="ghost" size="sm">
                    View All <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {pendingBookings.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <CheckCircle2 className="h-12 w-12 mx-auto mb-3 text-green-500" />
                  <p>No pending approvals. All caught up!</p>
                </div>
              ) : (
                <div className="divide-y">
                  {pendingBookings.slice(0, 5).map((booking) => (
                    <div key={booking.bookingId} className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
                      <div>
                        <p className="font-medium">{booking.resource?.resourceName || `Resource ${booking.resourceId}`}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(booking.startDatetime).toLocaleDateString()} •
                          {new Date(booking.startDatetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                          {new Date(booking.endDatetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        <p className="text-xs text-muted-foreground">By: {booking.user?.name || 'Unknown'}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleApprove(booking.bookingId)}>
                          <CheckCircle2 className="h-4 w-4 mr-1" /> Approve
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleReject(booking.bookingId)}>
                          <XCircle className="h-4 w-4 mr-1" /> Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid gap-6 sm:grid-cols-3">
            <Link href="/resources">
              <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold">Manage Resources</p>
                    <p className="text-sm text-muted-foreground">View and edit resources</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/admin">
              <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center">
                    <Settings className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-semibold">Admin Panel</p>
                    <p className="text-sm text-muted-foreground">System configuration</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/bookings">
              <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <FileText className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold">View Reports</p>
                    <p className="text-sm text-muted-foreground">Usage & analytics</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </>
      )}
    </DashboardLayout>
  )
}

// =============================================================================
// APPROVER DASHBOARD
// =============================================================================

function ApproverDashboard({ user, onLogout }: { user: { name: string; role: string; email: string }; onLogout: () => void }) {
  const { bookings: allBookings, isLoading, refresh } = useAllBookings()

  // Ensure array even if API returns unexpected data
  const bookingsArray = Array.isArray(allBookings) ? allBookings : []

  const pendingBookings = bookingsArray.filter(b => b.status === 'pending')
  const recentApproved = bookingsArray.filter(b => b.status === 'approved').slice(0, 5)
  const recentRejected = bookingsArray.filter(b => b.status === 'rejected').slice(0, 5)

  const sidebarItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", active: true },
    { href: "/admin", icon: Clock, label: "Pending Approvals" },
    { href: "/bookings", icon: Calendar, label: "My Bookings" },
    { href: "/resources", icon: Building2, label: "Resources" },
  ]

  const handleApprove = async (id: number) => {
    await bookingsApi.approveBooking(id)
    refresh()
  }

  const handleReject = async (id: number) => {
    await bookingsApi.rejectBooking(id)
    refresh()
  }

  return (
    <DashboardLayout user={user} onLogout={onLogout} sidebarItems={sidebarItems}>
      {/* Welcome Banner */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 p-8 text-white">
        <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
        <p className="mt-2 opacity-90">You have {pendingBookings.length} pending booking{pendingBookings.length !== 1 ? 's' : ''} to review.</p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          {/* Stats */}
          <div className="grid gap-6 sm:grid-cols-3 mb-8">
            <StatCard
              title="Pending Approvals"
              value={pendingBookings.length}
              icon={Clock}
              color="bg-yellow-500"
            />
            <StatCard
              title="Approved Today"
              value={recentApproved.length}
              icon={CheckCircle2}
              color="bg-green-500"
            />
            <StatCard
              title="Rejected"
              value={recentRejected.length}
              icon={XCircle}
              color="bg-red-500"
            />
          </div>

          {/* Pending Approvals */}
          <Card>
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-500" />
                Pending Booking Approvals
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {pendingBookings.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <CheckCircle2 className="h-12 w-12 mx-auto mb-3 text-green-500" />
                  <p>No pending approvals. Great job!</p>
                </div>
              ) : (
                <div className="divide-y">
                  {pendingBookings.map((booking) => (
                    <div key={booking.bookingId} className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
                      <div>
                        <p className="font-medium">{booking.resource?.resourceName || `Resource ${booking.resourceId}`}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(booking.startDatetime).toLocaleDateString()} •
                          {new Date(booking.startDatetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                          {new Date(booking.endDatetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        <p className="text-xs text-muted-foreground">Requested by: {booking.user?.name || 'Unknown'}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleApprove(booking.bookingId)}>
                          <CheckCircle2 className="h-4 w-4 mr-1" /> Approve
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleReject(booking.bookingId)}>
                          <XCircle className="h-4 w-4 mr-1" /> Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </DashboardLayout>
  )
}

// =============================================================================
// USER DASHBOARD
// =============================================================================

function UserDashboard({ user, onLogout }: { user: { name: string; role: string; email: string }; onLogout: () => void }) {
  const { bookings, isLoading, refresh } = useMyBookings()

  // Ensure array even if API returns unexpected data
  const bookingsArray = Array.isArray(bookings) ? bookings : []

  const upcomingBookings = bookingsArray
    .filter(b => new Date(b.startDatetime) > new Date() && b.status !== 'cancelled')
    .sort((a, b) => new Date(a.startDatetime).getTime() - new Date(b.startDatetime).getTime())
    .slice(0, 5)

  const pendingBookings = bookingsArray.filter(b => b.status === 'pending')
  const approvedBookings = bookingsArray.filter(b => b.status === 'approved')

  const sidebarItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", active: true },
    { href: "/resources", icon: Building2, label: "Browse Resources" },
    { href: "/bookings", icon: Calendar, label: "My Bookings" },
    { href: "/bookings/new", icon: PlusCircle, label: "Create Booking" },
  ]

  const handleCancel = async (id: number) => {
    await bookingsApi.cancelBooking(id)
    refresh()
  }

  return (
    <DashboardLayout user={user} onLogout={onLogout} sidebarItems={sidebarItems}>
      {/* Welcome Banner */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 p-8 text-white">
        <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
        <p className="mt-2 opacity-90">Ready to book some resources?</p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          {/* Stats */}
          <div className="grid gap-6 sm:grid-cols-3 mb-8">
            <StatCard
              title="Total Bookings"
              value={bookingsArray.length}
              icon={Calendar}
              color="bg-blue-500"
            />
            <StatCard
              title="Pending Approval"
              value={pendingBookings.length}
              icon={Clock}
              color="bg-yellow-500"
            />
            <StatCard
              title="Approved"
              value={approvedBookings.length}
              icon={CheckCircle2}
              color="bg-green-500"
            />
          </div>

          {/* Quick Action */}
          <Link href="/bookings/new">
            <Card className="mb-8 hover:shadow-lg transition-all cursor-pointer border-2 border-dashed border-primary/50 hover:border-primary">
              <CardContent className="p-6 flex items-center justify-center gap-3">
                <PlusCircle className="h-6 w-6 text-primary" />
                <span className="text-lg font-semibold text-primary">Book a New Resource</span>
              </CardContent>
            </Card>
          </Link>

          {/* Upcoming Bookings */}
          <Card>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Upcoming Bookings
                </CardTitle>
                <Link href="/bookings">
                  <Button variant="ghost" size="sm">
                    View All <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {upcomingBookings.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-3 text-muted-foreground/50" />
                  <p>No upcoming bookings.</p>
                  <Link href="/resources">
                    <Button className="mt-4">Book Your First Resource</Button>
                  </Link>
                </div>
              ) : (
                <div className="divide-y">
                  {upcomingBookings.map((booking) => (
                    <div key={booking.bookingId} className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
                      <div>
                        <p className="font-medium">{booking.resource?.resourceName || `Resource ${booking.resourceId}`}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(booking.startDatetime).toLocaleDateString()} •
                          {new Date(booking.startDatetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                          {new Date(booking.endDatetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${booking.status === 'approved'
                          ? 'bg-green-100 text-green-700'
                          : booking.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                          }`}>
                          {(booking.status || 'pending').charAt(0).toUpperCase() + (booking.status || 'pending').slice(1)}
                        </span>
                        {booking.status === 'pending' && (
                          <Button size="sm" variant="outline" onClick={() => handleCancel(booking.bookingId)}>
                            Cancel
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </DashboardLayout>
  )
}
