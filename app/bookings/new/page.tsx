"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ProtectedRoute } from "@/components/ProtectedRoute"
import { Navbar } from "@/components/Navbar"
import { useResources } from "@/hooks/useResources"
import { bookingsApi } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
    Calendar,
    Clock,
    Building2,
    ArrowLeft,
    Loader2,
    CheckCircle2,
    AlertCircle,
    XCircle,
    MapPin,
    Users
} from "lucide-react"
import type { Resource, ApiError } from "@/types"

export default function CreateBookingPage() {
    return (
        <ProtectedRoute>
            <CreateBookingContent />
        </ProtectedRoute>
    )
}

// Helper to format datetime for input[type="datetime-local"]
function formatDateTimeLocal(date: Date): string {
    const pad = (n: number) => n.toString().padStart(2, '0')
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

// Helper to format datetime for API (ISO 8601)
function formatDateTimeISO(dateTimeLocal: string): string {
    if (!dateTimeLocal) return ""
    // The datetime-local input gives us "YYYY-MM-DDTHH:MM"
    // We just need to ensure it's a valid ISO string
    return dateTimeLocal + ":00"
}

function CreateBookingContent() {
    const router = useRouter()
    const { resources, isLoading: resourcesLoading, error: resourcesError } = useResources()

    // Form state
    const [selectedResourceId, setSelectedResourceId] = useState<string>("")
    const [startDatetime, setStartDatetime] = useState<string>("")
    const [endDatetime, setEndDatetime] = useState<string>("")

    // UI state
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState<string | null>(null)
    const [submitSuccess, setSubmitSuccess] = useState(false)
    const [validationErrors, setValidationErrors] = useState<{
        resource?: string
        startDatetime?: string
        endDatetime?: string
    }>({})
    const [isConflictError, setIsConflictError] = useState(false)

    // Set default start time to next hour
    useEffect(() => {
        const now = new Date()
        now.setHours(now.getHours() + 1, 0, 0, 0)
        setStartDatetime(formatDateTimeLocal(now))

        const endTime = new Date(now)
        endTime.setHours(endTime.getHours() + 1)
        setEndDatetime(formatDateTimeLocal(endTime))
    }, [])

    // Ensure arrays for safety
    const resourcesArray = Array.isArray(resources) ? resources : []

    // Get selected resource details for display
    const selectedResource = resourcesArray.find(
        r => r.resourceId.toString() === selectedResourceId
    )

    // Get minimum datetime (now)
    const getMinDateTime = () => {
        return formatDateTimeLocal(new Date())
    }

    // Frontend validation
    const validateForm = (): boolean => {
        const errors: typeof validationErrors = {}

        if (!selectedResourceId) {
            errors.resource = "Please select a resource"
        }

        if (!startDatetime) {
            errors.startDatetime = "Please select a start date and time"
        }

        if (!endDatetime) {
            errors.endDatetime = "Please select an end date and time"
        }

        if (startDatetime && endDatetime) {
            const start = new Date(startDatetime)
            const end = new Date(endDatetime)

            if (end <= start) {
                errors.endDatetime = "End time must be after start time"
            }

            if (start < new Date()) {
                errors.startDatetime = "Start time cannot be in the past"
            }
        }

        setValidationErrors(errors)
        return Object.keys(errors).length === 0
    }

    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Clear previous errors
        setSubmitError(null)
        setIsConflictError(false)

        // Validate form
        if (!validateForm()) {
            return
        }

        setIsSubmitting(true)

        try {
            await bookingsApi.createBooking(
                parseInt(selectedResourceId),
                formatDateTimeISO(startDatetime),
                formatDateTimeISO(endDatetime)
            )

            setSubmitSuccess(true)

            // Redirect to My Bookings after a brief delay to show success message
            setTimeout(() => {
                router.push("/bookings")
            }, 1500)
        } catch (error: unknown) {
            console.error("Booking creation error:", error)

            // Handle different error types
            const axiosError = error as { response?: { status?: number; data?: ApiError } }

            if (axiosError.response) {
                const status = axiosError.response.status
                const data = axiosError.response.data

                if (status === 401) {
                    // Unauthorized - redirect to login
                    router.push("/login")
                    return
                }

                if (status === 403) {
                    setSubmitError("Access denied. You don't have permission to create bookings.")
                    return
                }

                if (status === 409) {
                    // Conflict - resource is already booked
                    setIsConflictError(true)
                    const message = typeof data?.message === 'string'
                        ? data.message
                        : Array.isArray(data?.message)
                            ? data.message.join(", ")
                            : "Resource is already booked for this time slot"
                    setSubmitError(message)
                    return
                }

                // Other errors - show backend message
                const message = typeof data?.message === 'string'
                    ? data.message
                    : Array.isArray(data?.message)
                        ? data.message.join(", ")
                        : "Failed to create booking. Please try again."
                setSubmitError(message)
            } else {
                setSubmitError("Network error. Please check your connection and try again.")
            }
        } finally {
            setIsSubmitting(false)
        }
    }

    // Group resources by building for better UX
    const groupedResources = resourcesArray.reduce((acc, resource) => {
        const buildingName = resource.building?.buildingName || "Unknown Building"
        if (!acc[buildingName]) {
            acc[buildingName] = []
        }
        acc[buildingName].push(resource)
        return acc
    }, {} as Record<string, Resource[]>)

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
            <Navbar />
            <main className="mx-auto max-w-3xl p-6">
                {/* Back Navigation */}
                <Link href="/dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group">
                    <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                    <span>Back to Dashboard</span>
                </Link>

                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                        Create Booking
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                        Book a resource for your needs. Select a resource and choose your preferred time slot.
                    </p>
                </div>

                {/* Success Message */}
                {submitSuccess && (
                    <Alert className="mb-6 border-green-500 bg-green-50 dark:bg-green-950/20">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                        <AlertTitle className="text-green-800 dark:text-green-400">Booking Created Successfully!</AlertTitle>
                        <AlertDescription className="text-green-700 dark:text-green-500">
                            Your booking request has been submitted. Redirecting to My Bookings...
                        </AlertDescription>
                    </Alert>
                )}

                {/* Error Message */}
                {submitError && (
                    <Alert className={`mb-6 ${isConflictError ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/20' : 'border-red-500 bg-red-50 dark:bg-red-950/20'}`}>
                        {isConflictError ? (
                            <AlertCircle className="h-5 w-5 text-amber-600" />
                        ) : (
                            <XCircle className="h-5 w-5 text-red-600" />
                        )}
                        <AlertTitle className={isConflictError ? 'text-amber-800 dark:text-amber-400' : 'text-red-800 dark:text-red-400'}>
                            {isConflictError ? 'Time Slot Unavailable' : 'Booking Failed'}
                        </AlertTitle>
                        <AlertDescription className={isConflictError ? 'text-amber-700 dark:text-amber-500' : 'text-red-700 dark:text-red-500'}>
                            {submitError}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Main Form Card */}
                <Card className="shadow-lg border-0 bg-card/50 backdrop-blur-sm">
                    <CardHeader className="border-b bg-muted/30">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Calendar className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <CardTitle>Booking Details</CardTitle>
                                <CardDescription>Fill in the details below to reserve a resource</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6">
                        {/* Loading State */}
                        {resourcesLoading ? (
                            <div className="flex flex-col items-center justify-center py-12">
                                <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                                <p className="text-muted-foreground">Loading available resources...</p>
                            </div>
                        ) : resourcesError ? (
                            <div className="flex flex-col items-center justify-center py-12">
                                <XCircle className="h-12 w-12 text-red-500 mb-4" />
                                <p className="text-red-600 font-medium">Failed to load resources</p>
                                <p className="text-muted-foreground text-sm mt-1">Please try refreshing the page</p>
                            </div>
                        ) : resourcesArray.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-12">
                                <Building2 className="h-12 w-12 text-muted-foreground/50 mb-4" />
                                <p className="text-muted-foreground font-medium">No Resources Available</p>
                                <p className="text-muted-foreground text-sm mt-1">There are no resources available for booking at this time.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Resource Selection */}
                                <div className="space-y-2">
                                    <Label htmlFor="resource" className="text-sm font-medium flex items-center gap-2">
                                        <Building2 className="h-4 w-4 text-muted-foreground" />
                                        Select Resource <span className="text-red-500">*</span>
                                    </Label>
                                    <Select
                                        value={selectedResourceId}
                                        onValueChange={(value) => {
                                            setSelectedResourceId(value)
                                            setValidationErrors(prev => ({ ...prev, resource: undefined }))
                                        }}
                                    >
                                        <SelectTrigger
                                            id="resource"
                                            className={`w-full h-12 ${validationErrors.resource ? 'border-red-500 focus:ring-red-500' : ''}`}
                                        >
                                            <SelectValue placeholder="Choose a resource to book..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {Object.entries(groupedResources).map(([buildingName, buildingResources]) => (
                                                <div key={buildingName}>
                                                    <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50 sticky top-0">
                                                        {buildingName}
                                                    </div>
                                                    {buildingResources.map((resource) => (
                                                        <SelectItem key={resource.resourceId} value={resource.resourceId.toString()}>
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-medium">{resource.resourceName}</span>
                                                                <span className="text-xs text-muted-foreground">
                                                                    • Floor {resource.floorNumber}
                                                                    {resource.capacity && ` • ${resource.capacity} seats`}
                                                                </span>
                                                            </div>
                                                        </SelectItem>
                                                    ))}
                                                </div>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {validationErrors.resource && (
                                        <p className="text-sm text-red-500 flex items-center gap-1">
                                            <AlertCircle className="h-3 w-3" />
                                            {validationErrors.resource}
                                        </p>
                                    )}
                                </div>

                                {/* Selected Resource Info */}
                                {selectedResource && (
                                    <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                                        <div className="flex items-start gap-4">
                                            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                                <Building2 className="h-6 w-6 text-primary" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-semibold text-foreground">{selectedResource.resourceName}</h4>
                                                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        <MapPin className="h-3 w-3" />
                                                        {selectedResource.building?.buildingName || "Unknown"} • Floor {selectedResource.floorNumber}
                                                    </span>
                                                    {selectedResource.capacity && (
                                                        <span className="flex items-center gap-1">
                                                            <Users className="h-3 w-3" />
                                                            {selectedResource.capacity} seats
                                                        </span>
                                                    )}
                                                </div>
                                                {selectedResource.description && (
                                                    <p className="mt-2 text-sm text-muted-foreground">{selectedResource.description}</p>
                                                )}
                                                {selectedResource.resourceType && (
                                                    <span className="mt-2 inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                                                        {selectedResource.resourceType.typeName}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Date Time Inputs */}
                                <div className="grid gap-6 sm:grid-cols-2">
                                    {/* Start DateTime */}
                                    <div className="space-y-2">
                                        <Label htmlFor="startDatetime" className="text-sm font-medium flex items-center gap-2">
                                            <Clock className="h-4 w-4 text-muted-foreground" />
                                            Start Date & Time <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            id="startDatetime"
                                            type="datetime-local"
                                            value={startDatetime}
                                            onChange={(e) => {
                                                setStartDatetime(e.target.value)
                                                setValidationErrors(prev => ({ ...prev, startDatetime: undefined }))
                                                setIsConflictError(false)
                                                setSubmitError(null)
                                            }}
                                            min={getMinDateTime()}
                                            className={`h-12 ${validationErrors.startDatetime || isConflictError ? 'border-red-500 focus:ring-red-500' : ''}`}
                                        />
                                        {validationErrors.startDatetime && (
                                            <p className="text-sm text-red-500 flex items-center gap-1">
                                                <AlertCircle className="h-3 w-3" />
                                                {validationErrors.startDatetime}
                                            </p>
                                        )}
                                    </div>

                                    {/* End DateTime */}
                                    <div className="space-y-2">
                                        <Label htmlFor="endDatetime" className="text-sm font-medium flex items-center gap-2">
                                            <Clock className="h-4 w-4 text-muted-foreground" />
                                            End Date & Time <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            id="endDatetime"
                                            type="datetime-local"
                                            value={endDatetime}
                                            onChange={(e) => {
                                                setEndDatetime(e.target.value)
                                                setValidationErrors(prev => ({ ...prev, endDatetime: undefined }))
                                                setIsConflictError(false)
                                                setSubmitError(null)
                                            }}
                                            min={startDatetime || getMinDateTime()}
                                            className={`h-12 ${validationErrors.endDatetime || isConflictError ? 'border-red-500 focus:ring-red-500' : ''}`}
                                        />
                                        {validationErrors.endDatetime && (
                                            <p className="text-sm text-red-500 flex items-center gap-1">
                                                <AlertCircle className="h-3 w-3" />
                                                {validationErrors.endDatetime}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Booking Summary */}
                                {selectedResourceId && startDatetime && endDatetime && !validationErrors.endDatetime && (
                                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                                        <h4 className="font-medium text-sm text-primary mb-2">Booking Summary</h4>
                                        <div className="grid gap-2 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Resource:</span>
                                                <span className="font-medium">{selectedResource?.resourceName}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Date:</span>
                                                <span className="font-medium">
                                                    {new Date(startDatetime).toLocaleDateString(undefined, {
                                                        weekday: 'long',
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Time:</span>
                                                <span className="font-medium">
                                                    {new Date(startDatetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    {' - '}
                                                    {new Date(endDatetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Duration:</span>
                                                <span className="font-medium">
                                                    {(() => {
                                                        const start = new Date(startDatetime)
                                                        const end = new Date(endDatetime)
                                                        const diffMs = end.getTime() - start.getTime()
                                                        const diffHrs = Math.floor(diffMs / (1000 * 60 * 60))
                                                        const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
                                                        if (diffHrs > 0 && diffMins > 0) return `${diffHrs}h ${diffMins}m`
                                                        if (diffHrs > 0) return `${diffHrs} hour${diffHrs > 1 ? 's' : ''}`
                                                        return `${diffMins} minute${diffMins > 1 ? 's' : ''}`
                                                    })()}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="mt-3 pt-3 border-t border-primary/10">
                                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                                <AlertCircle className="h-3 w-3" />
                                                Your booking will be pending approval after submission.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex gap-4 pt-4">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        className="flex-1"
                                        onClick={() => router.push("/dashboard")}
                                        disabled={isSubmitting}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        className="flex-1 h-12"
                                        disabled={isSubmitting || submitSuccess}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                                Creating Booking...
                                            </>
                                        ) : submitSuccess ? (
                                            <>
                                                <CheckCircle2 className="h-4 w-4 mr-2" />
                                                Booking Created!
                                            </>
                                        ) : (
                                            <>
                                                <Calendar className="h-4 w-4 mr-2" />
                                                Create Booking
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </form>
                        )}
                    </CardContent>
                </Card>

                {/* Help Text */}
                <div className="mt-6 text-center text-sm text-muted-foreground">
                    <p>
                        Need help? Contact your administrator for assistance with resource bookings.
                    </p>
                </div>
            </main>
        </div>
    )
}
