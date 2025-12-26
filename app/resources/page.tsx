"use client"

import { ProtectedRoute } from "@/components/ProtectedRoute"
import { Navbar } from "@/components/Navbar"
import { useResources } from "@/hooks/useResources"
import { ResourceCard } from "@/components/ResourceCard"

export default function ResourcesPage() {
  return (
    <ProtectedRoute>
      <ResourcesContent />
    </ProtectedRoute>
  )
}

function ResourcesContent() {
  const { resources, isLoading, error } = useResources()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl p-6">
        <div className="mb-8 border-4 border-black bg-primary p-6 shadow-md">
          <h1 className="font-mono text-3xl font-black text-primary-foreground">Resources</h1>
          <p className="mt-2 font-mono text-primary-foreground">Browse and book available resources.</p>
        </div>

        {isLoading ? (
          <div className="border-4 border-black bg-secondary p-8 text-center">
            <p className="font-mono text-lg font-bold">Loading resources...</p>
          </div>
        ) : error ? (
          <div className="border-4 border-black bg-primary p-8 text-center">
            <p className="font-mono text-lg font-bold text-primary-foreground">Failed to load resources</p>
          </div>
        ) : resources.length === 0 ? (
          <div className="border-4 border-black bg-muted p-8 text-center">
            <p className="font-mono text-lg font-bold">No resources available</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <ResourceCard key={resource.resourceId} resource={resource} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
