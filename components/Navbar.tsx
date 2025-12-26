"use client"

import Link from "next/link"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.push("/login")
  }

  return (
    <nav className="border-b-4 border-black bg-primary">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-mono text-2xl font-black text-primary-foreground">
          RMS
        </Link>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link href="/dashboard">
                <Button variant="secondary" className="font-bold">
                  Dashboard
                </Button>
              </Link>
              <Link href="/resources">
                <Button variant="secondary" className="font-bold">
                  Resources
                </Button>
              </Link>
              <Link href="/bookings">
                <Button variant="secondary" className="font-bold">
                  Bookings
                </Button>
              </Link>
              {user?.role === "admin" && (
                <Link href="/admin">
                  <Button variant="secondary" className="font-bold">
                    Admin
                  </Button>
                </Link>
              )}
              <div className="ml-4 flex items-center gap-3 border-4 border-black bg-white px-3 py-1">
                <span className="font-mono text-sm font-bold">{user?.name}</span>
                <span className="bg-black px-2 py-0.5 font-mono text-xs text-white uppercase">{user?.role}</span>
              </div>
              <Button onClick={handleLogout} variant="outline" className="font-bold bg-white">
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="secondary" className="font-bold">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="outline" className="font-bold bg-white">
                  Register
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
