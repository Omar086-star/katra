import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Heart, Users, Lightbulb, Globe, ChevronRight } from "lucide-react"
import Slide from './images/slide.jpg'
import Logo from './images/قطرة-مع-كتابة.png'

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ProjectCard } from "@/components/project-card"
import { NewsCard } from "@/components/news-card"
import { LanguageSwitcher } from "@/components/language-switcher"
import { DonateButton } from "@/components/donate-button"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative h-10 w-12 overflow-hidden rounded-full -600 ">
              
              <Image
              src={Logo}
              alt="Background"
              fill
              className="logo"
              priority
            />

              </div>
             
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-blue-600">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium text-gray-500 hover:text-blue-600">
              About Us
            </Link>
            <Link href="/projects" className="text-sm font-medium text-gray-500 hover:text-blue-600">
              Our Projects
            </Link>
            <Link href="/join" className="text-sm font-medium text-gray-500 hover:text-blue-600">
              Join Us
            </Link>
            <Link href="/blog" className="text-sm font-medium text-gray-500 hover:text-blue-600">
              Blog
            </Link>
            <Link href="/contact" className="text-sm font-medium text-gray-500 hover:text-blue-600">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <DonateButton />
            <Button variant="outline" size="icon" className="md:hidden">
              <span className="sr-only">Toggle menu</span>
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
                className="h-6 w-6"
              >
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 py-20 text-white">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-blue-900/30"></div>
            <Image
              src={Slide}
              alt="Background"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="container relative z-10 mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Every Drop Makes a Difference
              </h1>
              <p className="mb-8 text-lg text-blue-100 md:text-xl">
                Qatra Humanitarian Association is dedicated to providing relief, psychological support, and development
                opportunities to those in need around the world.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50" asChild>
                  <Link href="/donate">
                    Donate Now <Heart className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
                  <Link href="/about">
                    Learn More <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900">Our Mission & Vision</h2>
              <p className="mb-8 text-lg text-gray-600">
                We strive to create a world where every person has access to basic necessities, psychological support,
                and opportunities for growth and development.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <Card className="border-2 border-blue-100 transition-all hover:border-blue-200 hover:shadow-md">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-blue-100 p-3">
                    <Heart className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Relief</h3>
                  <p className="text-gray-600">
                    Providing immediate assistance to communities affected by crises, conflicts, and natural disasters.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-2 border-blue-100 transition-all hover:border-blue-200 hover:shadow-md">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-blue-100 p-3">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Psychological Support</h3>
                  <p className="text-gray-600">
                    Offering mental health services and emotional support to individuals affected by trauma and
                    hardship.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-2 border-blue-100 transition-all hover:border-blue-200 hover:shadow-md">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-blue-100 p-3">
                    <Lightbulb className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Development</h3>
                  <p className="text-gray-600">
                    Creating sustainable solutions and opportunities for communities to thrive and become self-reliant.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12 flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Our Projects</h2>
              <Link href="/projects" className="flex items-center text-blue-600 hover:text-blue-700">
                View All Projects <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <ProjectCard
                title="Emergency Relief in Lebanon"
                category="Relief"
                image="/placeholder.svg?height=400&width=600"
                description="Providing essential supplies and medical aid to families affected by the recent crisis."
                progress={75}
                goal={50000}
                raised={37500}
              />
              <ProjectCard
                title="Children's Trauma Therapy"
                category="Psychological Support"
                image="/placeholder.svg?height=400&width=600"
                description="Specialized therapy sessions for children who have experienced conflict and displacement."
                progress={60}
                goal={30000}
                raised={18000}
              />
              <ProjectCard
                title="Women's Empowerment Program"
                category="Development"
                image="/placeholder.svg?height=400&width=600"
                description="Skills training and microfinance opportunities for women in underserved communities."
                progress={40}
                goal={25000}
                raised={10000}
              />
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="bg-blue-600 py-16 text-white">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-12 text-3xl font-bold">Our Impact</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-4">
              <div className="text-center">
                <p className="mb-2 text-4xl font-bold">50+</p>
                <p className="text-blue-100">Projects Completed</p>
              </div>
              <div className="text-center">
                <p className="mb-2 text-4xl font-bold">100K+</p>
                <p className="text-blue-100">People Helped</p>
              </div>
              <div className="text-center">
                <p className="mb-2 text-4xl font-bold">15</p>
                <p className="text-blue-100">Countries Reached</p>
              </div>
              <div className="text-center">
                <p className="mb-2 text-4xl font-bold">1000+</p>
                <p className="text-blue-100">Volunteers</p>
              </div>
            </div>
          </div>
        </section>

        {/* Latest News */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12 flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Latest News</h2>
              <Link href="/blog" className="flex items-center text-blue-600 hover:text-blue-700">
                View All News <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <NewsCard
                title="New Medical Clinic Opens in Rural Community"
                date="May 15, 2025"
                image="/placeholder.svg?height=300&width=500"
                excerpt="Our latest healthcare initiative brings essential medical services to an underserved area."
              />
              <NewsCard
                title="Annual Fundraising Gala Raises Record Amount"
                date="April 28, 2025"
                image="/placeholder.svg?height=300&width=500"
                excerpt="Thanks to our generous donors, we raised over $200,000 to support our humanitarian projects."
              />
              <NewsCard
                title="Volunteer Spotlight: Meet Sarah"
                date="April 10, 2025"
                image="/placeholder.svg?height=300&width=500"
                excerpt="Learn about Sarah's journey as a volunteer and the impact she's making in refugee communities."
              />
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-lg">
              <div className="text-center">
                <h2 className="mb-4 text-3xl font-bold text-gray-900">Join Our Mission</h2>
                <p className="mb-8 text-lg text-gray-600">
                  Whether through donations, volunteering, or partnerships, there are many ways to support our work and
                  make a difference.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                    <Link href="/donate">
                      Donate Now <Heart className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-blue-600 text-blue-600 hover:bg-blue-50"
                    asChild
                  >
                    <Link href="/join">
                      Volunteer <Users className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-blue-600 text-blue-600 hover:bg-blue-50"
                    asChild
                  >
                    <Link href="/contact">
                      Partner With Us <Globe className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-12 text-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white">
                  <div className="absolute inset-0 flex items-center justify-center text-blue-600">
                    <span className="text-xl font-bold">Q</span>
                  </div>
                </div>
                <span className="text-xl font-bold">Qatra</span>
              </div>
              <p className="mt-4 text-gray-400">
                A humanitarian association dedicated to making a positive impact in communities around the world.
              </p>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-bold">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="text-gray-400 hover:text-white">
                    Our Projects
                  </Link>
                </li>
                <li>
                  <Link href="/join" className="text-gray-400 hover:text-white">
                    Join Us
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-gray-400 hover:text-white">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-400 hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-bold">Contact Us</h3>
              <address className="not-italic text-gray-400">
                <p>123 Humanitarian St.</p>
                <p>Beirut, Lebanon</p>
                <p className="mt-2">Email: info@qatra.org</p>
                <p>Phone: +961 1 234 567</p>
              </address>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-bold">Subscribe to Our Newsletter</h3>
              <form className="space-y-4">
                <div>
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full rounded-md border border-gray-700 bg-gray-800 px-4 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Subscribe</Button>
              </form>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2025 Qatra Humanitarian Association. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
