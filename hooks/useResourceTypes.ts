"use client"

import useSWR from "swr"
import { resourceTypesApi } from "@/lib/api"
import type { ResourceType } from "@/types"

export function useResourceTypes() {
    const { data, error, isLoading, mutate } = useSWR<ResourceType[]>(
        "resource-types",
        () => resourceTypesApi.getAllResourceTypes(),
    )

    return {
        resourceTypes: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}

export function useResourceType(id: number) {
    const { data, error, isLoading, mutate } = useSWR<ResourceType>(
        id ? `resource-type-${id}` : null,
        () => resourceTypesApi.getResourceTypeById(id),
    )

    return {
        resourceType: data,
        isLoading,
        error,
        refresh: mutate,
    }
}
