"use client"

import useSWR from "swr"
import { maintenanceApi } from "@/lib/api"
import type { Maintenance } from "@/types"

export function useAllMaintenance() {
    const { data, error, isLoading, mutate } = useSWR<Maintenance[]>(
        "maintenance",
        () => maintenanceApi.getAllMaintenance(),
    )

    return {
        maintenance: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}

export function useResourceMaintenance(resourceId: number) {
    const { data, error, isLoading, mutate } = useSWR<Maintenance[]>(
        resourceId ? `maintenance-resource-${resourceId}` : null,
        () => maintenanceApi.getMaintenanceByResource(resourceId),
    )

    return {
        maintenance: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}

export function useMaintenance(id: number) {
    const { data, error, isLoading, mutate } = useSWR<Maintenance>(
        id ? `maintenance-${id}` : null,
        () => maintenanceApi.getMaintenanceById(id),
    )

    return {
        maintenance: data,
        isLoading,
        error,
        refresh: mutate,
    }
}
