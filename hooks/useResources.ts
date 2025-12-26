"use client"

import useSWR from "swr"
import { resourcesApi } from "@/lib/api"
import type { Resource } from "@/types"

export function useResources() {
  const { data, error, isLoading, mutate } = useSWR<Resource[]>("resources", () => resourcesApi.getResources())

  return {
    resources: data || [],
    isLoading,
    error,
    refresh: mutate,
  }
}

export function useResource(id: number) {
  const { data, error, isLoading, mutate } = useSWR<Resource>(id ? `resource-${id}` : null, () =>
    resourcesApi.getResourceById(id),
  )

  return {
    resource: data,
    isLoading,
    error,
    refresh: mutate,
  }
}

export function useResourcesByBuilding(buildingId: number) {
  const { data, error, isLoading, mutate } = useSWR<Resource[]>(
    buildingId ? `resources-building-${buildingId}` : null,
    () => resourcesApi.getResourcesByBuilding(buildingId),
  )

  return {
    resources: data || [],
    isLoading,
    error,
    refresh: mutate,
  }
}
