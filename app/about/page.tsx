import Image from "next/image"
import Link from "next/link"
import { Heart, Users, Lightbulb, Target, Award, Shield } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Page Header */}
      <section className="bg-blue-600 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold">About Qatra</h1>
            <p className="text-xl text-blue-100">
              Learn about our mission, vision, and the impact we're making around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-gray-900">Who We Are</h2>
              <p className="mb-4 text-lg text-gray-600">
                Qatra Humanitarian Association is a non-profit organization dedicated to providing relief, psychological
                support, and development opportunities to communities in need around the world.
              </p>
              <p className="mb-4 text-lg text-gray-600">
                Founded in 2015, our name "Qatra" (meaning "droplet" in Arabic) reflects our belief that even small
                contributions can create ripples of positive change.
              </p>
              <p className="text-lg text-gray-600">
                We work with local partners, international organizations, and dedicated volunteers to implement
                sustainable solutions that address both immediate needs and long-term challenges.
              </p>
            </div>
            <div className="relative h-[400px] overflow-hidden rounded-xl">
              <Image
                src="/placeholder.svg?height=800&width=600"
                alt="Qatra team members"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-12 text-3xl font-bold text-gray-900">Our Vision & Mission</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-2 border-blue-100 transition-all hover:border-blue-200 hover:shadow-md">
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 rounded-full bg-blue-100 p-3">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="mb-4 text-2xl font-bold">Our Vision</h3>
                <p className="text-gray-600">
                  A world where every person has access to basic necessities, psychological well-being, and
                  opportunities for growth and development, regardless of their circumstances or location.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-blue-100 transition-all hover:border-blue-200 hover:shadow-md">
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 rounded-full bg-blue-100 p-3">
                  <Award className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="mb-4 text-2xl font-bold">Our Mission</h3>
                <p className="text-gray-600">
                  To provide immediate relief, psychological support, and sustainable development solutions to
                  communities affected by crises, conflicts, and poverty, while empowering them to build a better
                  future.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">Our Core Values</h2>
            <p className="mb-12 text-lg text-gray-600">
              These principles guide our work and define our approach to humanitarian assistance.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-blue-100 p-4">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Compassion</h3>
              <p className="text-gray-600">
                We approach our work with empathy and genuine care for the well-being of those we serve.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-blue-100 p-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Integrity</h3>
              <p className="text-gray-600">
                We maintain the highest ethical standards and transparency in all our operations and partnerships.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-blue-100 p-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Inclusivity</h3>
              <p className="text-gray-600">
                We serve all people in need, regardless of race, religion, nationality, or political affiliation.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-blue-100 p-4">
                <Lightbulb className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Innovation</h3>
              <p className="text-gray-600">
                We continuously seek creative and effective solutions to complex humanitarian challenges.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-blue-100 p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-8 w-8 text-blue-600"
                >
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                  <path d="m7 10 3 3 7-7" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold">Accountability</h3>
              <p className="text-gray-600">
                We take responsibility for our actions and are committed to achieving measurable results.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-blue-100 p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-8 w-8 text-blue-600"
                >
                  <path d="M12 22v-5" />
                  <path d="M9 8V2" />
                  <path d="M15 8V2" />
                  <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold">Sustainability</h3>
              <p className="text-gray-600">
                We design programs that create lasting positive change and empower communities to thrive independently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="bg-blue-600 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Our Objectives</h2>
            <p className="mb-12 text-lg text-blue-100">
              We are committed to achieving these key goals through our humanitarian work.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
              <h3 className="mb-4 text-xl font-bold">Emergency Response</h3>
              <p className="text-blue-100">
                Provide rapid and effective assistance to communities affected by natural disasters, conflicts, and
                other emergencies.
              </p>
            </div>
            <div className="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
              <h3 className="mb-4 text-xl font-bold">Healthcare Access</h3>
              <p className="text-blue-100">
                Improve access to quality healthcare services, including mental health support, in underserved
                communities.
              </p>
            </div>
            <div className="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
              <h3 className="mb-4 text-xl font-bold">Education Support</h3>
              <p className="text-blue-100">
                Enhance educational opportunities for children and adults through schools, training programs, and
                scholarships.
              </p>
            </div>
            <div className="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
              <h3 className="mb-4 text-xl font-bold">Community Development</h3>
              <p className="text-blue-100">
                Implement sustainable projects that strengthen infrastructure, create economic opportunities, and build
                community resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl rounded-xl bg-gray-50 p-8 text-center shadow-lg">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">Join Our Mission</h2>
            <p className="mb-8 text-lg text-gray-600">
              Together, we can make a meaningful difference in the lives of those who need it most.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                <Link href="/donate">
                  <Heart className="mr-2 h-5 w-5" /> Donate Now
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-50" asChild>
                <Link href="/join">
                  <Users className="mr-2 h-5 w-5" /> Volunteer With Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
