"use client"

import useSWR from "swr"
import { buildingsApi } from "@/lib/api"
import type { Building } from "@/types"

export function useBuildings() {
    const { data, error, isLoading, mutate } = useSWR<Building[]>("buildings", () => buildingsApi.getAllBuildings())

    return {
        buildings: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}

export function useBuilding(id: number) {
    const { data, error, isLoading, mutate } = useSWR<Building>(
        id ? `building-${id}` : null,
        () => buildingsApi.getBuildingById(id),
    )

    return {
        building: data,
        isLoading,
        error,
        refresh: mutate,
    }
}
