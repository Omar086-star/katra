import { Mail, Phone, MapPin, Clock, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Page Header */}
      <section className="bg-blue-600 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold">Contact Us</h1>
            <p className="text-xl text-blue-100">We're here to answer your questions and hear your feedback.</p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center rounded-lg bg-white p-6 text-center shadow-sm">
              <div className="mb-4 rounded-full bg-blue-100 p-3">
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-lg font-bold">Email</h3>
              <p className="text-gray-600">info@qatra.org</p>
              <p className="text-gray-600">support@qatra.org</p>
            </div>
            <div className="flex flex-col items-center rounded-lg bg-white p-6 text-center shadow-sm">
              <div className="mb-4 rounded-full bg-blue-100 p-3">
                <Phone className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-lg font-bold">Phone</h3>
              <p className="text-gray-600">+961 1 234 567</p>
              <p className="text-gray-600">+961 1 234 568</p>
            </div>
            <div className="flex flex-col items-center rounded-lg bg-white p-6 text-center shadow-sm">
              <div className="mb-4 rounded-full bg-blue-100 p-3">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-lg font-bold">Address</h3>
              <p className="text-gray-600">123 Humanitarian St.</p>
              <p className="text-gray-600">Beirut, Lebanon</p>
            </div>
            <div className="flex flex-col items-center rounded-lg bg-white p-6 text-center shadow-sm">
              <div className="mb-4 rounded-full bg-blue-100 p-3">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-lg font-bold">Office Hours</h3>
              <p className="text-gray-600">Monday - Friday</p>
              <p className="text-gray-600">9:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-gray-900">Send Us a Message</h2>
              <form className="space-y-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input id="first-name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input id="last-name" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Select>
                    <SelectTrigger id="subject">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="donation">Donation Question</SelectItem>
                      <SelectItem value="volunteer">Volunteering</SelectItem>
                      <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                      <SelectItem value="media">Media Inquiry</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" rows={5} required />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  <Send className="mr-2 h-5 w-5" /> Send Message
                </Button>
              </form>
            </div>

            {/* Map */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-gray-900">Our Location</h2>
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="h-[400px] w-full bg-gray-200">
                  {/* Google Maps iframe would go here */}
                  <div className="flex h-full items-center justify-center bg-gray-100">
                    <p className="text-gray-500">Google Maps Integration</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-lg font-bold">Qatra Headquarters</h3>
                  <p className="text-gray-600">
                    Our main office is located in the heart of Beirut, easily accessible by public transportation.
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-blue-600">
                    <MapPin className="h-5 w-5" />
                    <span>123 Humanitarian St., Beirut, Lebanon</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-2 text-lg font-bold">How can I volunteer with Qatra?</h3>
                <p className="text-gray-600">
                  You can apply to volunteer through our Join Us page. We have opportunities for both local and
                  international volunteers with various skills and backgrounds.
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-2 text-lg font-bold">Is my donation tax-deductible?</h3>
                <p className="text-gray-600">
                  Yes, Qatra is a registered non-profit organization, and donations are tax-deductible in many
                  countries. We provide receipts for all donations.
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-2 text-lg font-bold">How is my donation used?</h3>
                <p className="text-gray-600">
                  Your donation directly supports our humanitarian projects. We maintain transparency in our financial
                  reporting, and you can view our annual reports on our website.
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-2 text-lg font-bold">Can my organization partner with Qatra?</h3>
                <p className="text-gray-600">
                  Yes, we welcome partnerships with organizations that share our values and mission. Please contact us
                  through the form above or email partnerships@qatra.org to discuss potential collaboration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
