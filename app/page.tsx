"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import {
  Calendar,
  Building2,
  Users,
  Shield,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  LayoutDashboard
} from "lucide-react"

export default function LandingPage() {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Only redirect if already authenticated (after loading completes)
  useEffect(() => {
    if (mounted && !isLoading && isAuthenticated) {
      router.push("/dashboard")
    }
  }, [isAuthenticated, isLoading, router, mounted])

  // Show skeleton loading only briefly, then show content
  // Don't block on auth check - landing page should be visible to everyone
  if (!mounted) {
    return null // Prevent hydration mismatch
  }

  const features = [
    {
      icon: Building2,
      title: "Resource Management",
      description: "Manage rooms, equipment, and facilities across multiple buildings efficiently."
    },
    {
      icon: Calendar,
      title: "Smart Booking",
      description: "Book resources with real-time availability checks and conflict prevention."
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Role-based access control with admin, approver, and user permissions."
    },
    {
      icon: Shield,
      title: "Approval Workflow",
      description: "Streamlined approval process for bookings with notification system."
    }
  ]

  const benefits = [
    "Real-time availability tracking",
    "Multi-building support",
    "Automated approval workflows",
    "Detailed usage reports",
    "Mobile-responsive design",
    "Secure authentication"
  ]

  return (
    <div className="min-h-screen hero-pattern">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                RMS
              </span>
            </div>

            {/* Nav Links */}
            <div className="flex items-center gap-3">
              {isLoading ? (
                <div className="h-10 w-24 bg-muted animate-pulse rounded-lg" />
              ) : isAuthenticated ? (
                <Link href="/dashboard">
                  <Button className="font-medium shadow-lg hover:shadow-xl transition-shadow">
                    Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="ghost" className="font-medium hover:bg-secondary">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button className="font-medium shadow-lg hover:shadow-xl transition-shadow">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="stagger-children">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Sparkles className="h-4 w-4" />
                Streamline your resource management
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Manage Resources
                <span className="block bg-gradient-to-r from-primary via-purple-500 to-accent bg-clip-text text-transparent animate-gradient">
                  Effortlessly
                </span>
              </h1>

              <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                A comprehensive solution for managing rooms, equipment, and facilities.
                Book, approve, and track resources across your organization with ease.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {isAuthenticated ? (
                  <Link href="/dashboard">
                    <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                      Go to Dashboard
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link href="/register">
                      <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                        Start Free
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                    <Link href="/login">
                      <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 hover:bg-secondary transition-colors">
                        Sign In
                      </Button>
                    </Link>
                  </>
                )}
              </div>

              {/* Trust indicators */}
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  Free to start
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  No credit card required
                </div>
              </div>
            </div>

            {/* Right: Visual Element */}
            <div className="relative animate-fade-in">
              <div className="relative">
                {/* Decorative background */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-3xl transform rotate-6" />

                {/* Card stack visualization */}
                <div className="relative space-y-4">
                  {/* Main card */}
                  <div className="bg-card rounded-2xl shadow-2xl p-6 border border-border">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">Today&apos;s Bookings</h3>
                      <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">Live</span>
                    </div>
                    <div className="space-y-3">
                      {[
                        { room: "Conference Room A", time: "09:00 - 11:00", status: "approved" },
                        { room: "Lab Equipment #3", time: "14:00 - 16:00", status: "pending" },
                        { room: "Meeting Room B", time: "16:00 - 17:30", status: "approved" },
                      ].map((booking, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                          <div>
                            <p className="font-medium text-sm">{booking.room}</p>
                            <p className="text-xs text-muted-foreground">{booking.time}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full ${booking.status === 'approved'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                            }`}>
                            {booking.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stats card */}
                  <div className="absolute -bottom-6 -right-6 bg-card rounded-xl shadow-lg p-4 border border-border animate-float">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">98%</p>
                        <p className="text-xs text-muted-foreground">Approval Rate</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything you need to manage resources
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our platform provides all the tools you need to efficiently manage
              and book resources across your organization.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group bg-card p-6 rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Built for modern organizations
              </h2>
              <p className="text-muted-foreground mb-8">
                Whether you&apos;re managing a small office or a large campus,
                RMS scales with your needs and provides the features you need.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="h-3 w-3 text-green-600" />
                    </div>
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-card rounded-2xl shadow-xl p-8 border border-border">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary/10 mb-4">
                    <Building2 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Ready to get started?</h3>
                  <p className="text-muted-foreground mb-6">
                    Create your free account and start managing resources today.
                  </p>
                  <Link href="/register">
                    <Button size="lg" className="w-full">
                      Create Free Account
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <LayoutDashboard className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">Resource Management System</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 RMS. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
