"use client"

import useSWR from "swr"
import { facilitiesApi, cupboardsApi, shelvesApi } from "@/lib/api"
import type { Facility, Cupboard, Shelf } from "@/types"

// Facilities hooks
export function useFacilities(resourceId: number) {
    const { data, error, isLoading, mutate } = useSWR<Facility[]>(
        resourceId ? `facilities-${resourceId}` : null,
        () => facilitiesApi.getFacilitiesByResource(resourceId),
    )

    return {
        facilities: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}

// Cupboards hooks
export function useCupboards(resourceId: number) {
    const { data, error, isLoading, mutate } = useSWR<Cupboard[]>(
        resourceId ? `cupboards-${resourceId}` : null,
        () => cupboardsApi.getCupboardsByResource(resourceId),
    )

    return {
        cupboards: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}

// Shelves hooks
export function useShelves(cupboardId: number) {
    const { data, error, isLoading, mutate } = useSWR<Shelf[]>(
        cupboardId ? `shelves-${cupboardId}` : null,
        () => shelvesApi.getShelvesByCupboard(cupboardId),
    )

    return {
        shelves: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}
