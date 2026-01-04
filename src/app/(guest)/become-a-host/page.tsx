
"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, DollarSign, Shield, Users } from "lucide-react"

export default function BecomeAHostPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary/10 via-background to-background overflow-hidden">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Turn your space into <span className="text-primary">income</span>
            </h1>
            <p className="text-xl text-muted-foreground md:pr-20">
              Join thousands of hosts renting their homes. Only pay 3% per booking. We handle the payments, you handle the keys.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/dashboard">
                <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-12">
                  Get Started
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full sm:w-auto h-12">
                Estimate Earnings
              </Button>
            </div>
          </div>
        </div>
        {/* Abstract shapes/bg */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </section>

      {/* Benefits Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">Protected Payments</h3>
              <p className="text-muted-foreground">
                We release your payments 24 hours after your guest checks in. Secure and reliable.
              </p>
            </div>
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">Verified Guests</h3>
              <p className="text-muted-foreground">
                All guests must provide ID verification before booking. You're in control.
              </p>
            </div>
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <DollarSign className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">Low Fees</h3>
              <p className="text-muted-foreground">
                It's free to list your space. We only charge 3% per reservation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator / CTA */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <h2 className="text-3xl font-bold">Ready to start hosting?</h2>
              <p className="text-primary-foreground/80 text-lg">
                Create a listing in minutes and start earning.
              </p>
            </div>
            <Link href="/dashboard">
                <Button size="lg" variant="secondary" className="w-full md:w-auto text-lg px-8 h-14">
                List Your Space
                </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
