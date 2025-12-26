"use client"

import useSWR from "swr"
import { reportsApi } from "@/lib/api"
import type {
    ResourceWiseBookingReport,
    ResourceTypeUsageReport,
    MaintenanceHistoryReport,
    MonthlyBookingsReport,
} from "@/types"

export function useResourceWiseBookings() {
    const { data, error, isLoading, mutate } = useSWR<ResourceWiseBookingReport[]>(
        "reports-resource-wise-bookings",
        () => reportsApi.getResourceWiseBookings(),
    )

    return {
        report: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}

export function useResourceTypeUsage() {
    const { data, error, isLoading, mutate } = useSWR<ResourceTypeUsageReport[]>(
        "reports-resource-type-usage",
        () => reportsApi.getResourceTypeUsage(),
    )

    return {
        report: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}

export function useMaintenanceHistoryReport() {
    const { data, error, isLoading, mutate } = useSWR<MaintenanceHistoryReport[]>(
        "reports-maintenance-history",
        () => reportsApi.getMaintenanceHistory(),
    )

    return {
        report: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}

export function useMonthlyBookings() {
    const { data, error, isLoading, mutate } = useSWR<MonthlyBookingsReport[]>(
        "reports-monthly-bookings",
        () => reportsApi.getMonthlyBookings(),
    )

    return {
        report: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}
