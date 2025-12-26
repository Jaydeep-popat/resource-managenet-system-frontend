"use client"

import useSWR from "swr"
import { usersApi } from "@/lib/api"
import type { User } from "@/types"

export function useUsers() {
    const { data, error, isLoading, mutate } = useSWR<User[]>("users", () => usersApi.getAllUsers())

    return {
        users: data || [],
        isLoading,
        error,
        refresh: mutate,
    }
}

export function useUser(id: number) {
    const { data, error, isLoading, mutate } = useSWR<User>(
        id ? `user-${id}` : null,
        () => usersApi.getUserById(id),
    )

    return {
        user: data,
        isLoading,
        error,
        refresh: mutate,
    }
}
