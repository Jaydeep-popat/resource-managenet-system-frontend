"use client"

import { useState, useCallback } from "react"
import type { ApiError } from "@/types"
import type { AxiosError } from "axios"

interface UseApiState<T> {
  data: T | null
  isLoading: boolean
  error: ApiError | null
}

/**
 * Helper to normalize error message (can be string or string[])
 */
function normalizeErrorMessage(message: string | string[] | undefined): string {
  if (!message) return "An error occurred"
  if (Array.isArray(message)) {
    return message.join(", ")
  }
  return message
}

export function useApi<T>() {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    isLoading: false,
    error: null,
  })

  const execute = useCallback(async (apiCall: () => Promise<T>) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))
    try {
      const data = await apiCall()
      setState({ data, isLoading: false, error: null })
      return data
    } catch (err) {
      const axiosError = err as AxiosError<ApiError>
      const rawMessage = axiosError.response?.data?.message
      const error: ApiError = {
        statusCode: axiosError.response?.status || 500,
        message: normalizeErrorMessage(rawMessage),
        error: axiosError.response?.data?.error,
      }
      setState({ data: null, isLoading: false, error })
      throw error
    }
  }, [])

  const reset = useCallback(() => {
    setState({ data: null, isLoading: false, error: null })
  }, [])

  return { ...state, execute, reset }
}
