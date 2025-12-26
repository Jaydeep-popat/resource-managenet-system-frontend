"use client"

import type { Resource } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface ResourceCardProps {
  resource: Resource
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Card className="border-4 border-black shadow-md transition-transform hover:-translate-y-1 hover:shadow-lg">
      <CardHeader className="border-b-4 border-black bg-secondary">
        <CardTitle className="font-mono text-xl font-black">{resource.resourceName}</CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="bg-black px-2 py-0.5 font-mono text-xs text-white uppercase">
              {resource.resourceType?.typeName}
            </span>
          </div>
          <p className="font-mono text-sm">
            <strong>Building:</strong> {resource.building?.buildingName}
          </p>
          <p className="font-mono text-sm">
            <strong>Floor:</strong> {resource.floorNumber}
          </p>
          <p className="font-mono text-sm">
            <strong>Capacity:</strong> {resource.capacity} people
          </p>
        </div>
        <Link href={`/resources/${resource.resourceId}`} className="mt-4 block">
          <Button className="w-full font-bold">Book Now</Button>
        </Link>
      </CardContent>
    </Card>
  )
}
