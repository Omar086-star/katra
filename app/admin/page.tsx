"use client"

import { useState } from "react"
import Link from "next/link"
import { Upload, Trash2, Edit, Book, FileText, Home, LogOut, ChevronDown, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function AdminDashboard() {
  const [magazines, setMagazines] = useState([
    { id: 1, title: "Summer Adventure", date: "June 2025", status: "Published" },
    { id: 2, title: "Space Explorers", date: "May 2025", status: "Published" },
    { id: 3, title: "Ocean Wonders", date: "April 2025", status: "Published" },
  ])

  const [activities, setActivities] = useState([
    { id: 1, title: "Jungle Coloring Pages", type: "Coloring", date: "June 10, 2025" },
    { id: 2, title: "Ocean Puzzles", type: "Puzzle", date: "May 15, 2025" },
    { id: 3, title: "Space Adventure Game", type: "Game", date: "April 20, 2025" },
    { id: 4, title: "Dinosaur Maze", type: "Puzzle", date: "March 5, 2025" },
  ])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="sticky top-0 z-10 bg-white border-b shadow-sm">
        <div className="container flex items-center justify-between h-16 px-4 mx-auto">
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8 overflow-hidden rounded-full bg-gradient-to-r from-purple-600 to-blue-500">
              <Book className="absolute w-5 h-5 text-white transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" />
            </div>
            <h1 className="text-xl font-bold text-gray-800">KidsMag Admin</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
              <Input type="search" placeholder="Search..." className="pl-10 w-[200px] lg:w-[300px]" />
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 overflow-hidden rounded-full bg-purple-100">
                <img
                  src="/placeholder.svg?height=32&width=32&text=A"
                  alt="Admin"
                  className="object-cover w-full h-full"
                />
              </div>
              <span className="hidden text-sm font-medium text-gray-700 md:inline-block">Admin User</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="fixed inset-y-0 left-0 z-10 flex-shrink-0 w-64 mt-16 overflow-y-auto bg-white border-r shadow-sm hidden md:block">
          <nav className="flex flex-col h-full p-4">
            <div className="space-y-1">
              <Link
                href="/"
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 transition-colors rounded-md hover:bg-gray-100"
              >
                <Home className="w-5 h-5 text-gray-500" />
                Back to Website
              </Link>

              <Link
                href="/admin"
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-purple-700 transition-colors bg-purple-50 rounded-md"
              >
                <Book className="w-5 h-5 text-purple-600" />
                Content Management
              </Link>

              <Link
                href="#"
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 transition-colors rounded-md hover:bg-gray-100"
              >
                <FileText className="w-5 h-5 text-gray-500" />
                Analytics
              </Link>
            </div>

            <div className="flex items-center gap-3 px-3 py-2 mt-auto text-sm font-medium text-gray-700 transition-colors rounded-md hover:bg-gray-100">
              <LogOut className="w-5 h-5 text-gray-500" />
              Logout
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:ml-64 mt-16">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-2xl font-bold text-gray-800">Content Management</h1>

              <div className="flex gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Content
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Upload New Content</DialogTitle>
                      <DialogDescription>Upload a new magazine issue or activity for kids to enjoy.</DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="content-type">Content Type</Label>
                        <Select defaultValue="magazine">
                          <SelectTrigger id="content-type">
                            <SelectValue placeholder="Select content type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="magazine">Magazine Issue</SelectItem>
                            <SelectItem value="activity">Activity</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="title">Title</Label>
                        <Input id="title" placeholder="Enter title" />
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="file">File</Label>
                        <div className="flex items-center justify-center w-full">
                          <label
                            htmlFor="file-upload"
                            className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 border-gray-300 hover:bg-gray-100"
                          >
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              <Upload className="w-8 h-8 mb-2 text-gray-400" />
                              <p className="mb-2 text-sm text-gray-500">
                                <span className="font-semibold">Click to upload</span> or drag and drop
                              </p>
                              <p className="text-xs text-gray-500">PDF or Image files</p>
                            </div>
                            <input id="file-upload" type="file" className="hidden" />
                          </label>
                        </div>
                      </div>
                    </div>

                    <DialogFooter>
                      <Button variant="outline">Cancel</Button>
                      <Button className="bg-gradient-to-r from-purple-600 to-blue-500">Upload</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            <Tabs defaultValue="magazines" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="magazines" className="text-base">
                  Magazine Issues
                </TabsTrigger>
                <TabsTrigger value="activities" className="text-base">
                  Activities
                </TabsTrigger>
              </TabsList>

              <TabsContent value="magazines">
                <Card>
                  <CardHeader>
                    <CardTitle>Magazine Issues</CardTitle>
                    <CardDescription>Manage all published and upcoming magazine issues.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Release Date</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {magazines.map((magazine) => (
                          <TableRow key={magazine.id}>
                            <TableCell className="font-medium">{magazine.title}</TableCell>
                            <TableCell>{magazine.date}</TableCell>
                            <TableCell>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                {magazine.status}
                              </span>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button variant="outline" size="icon" className="w-8 h-8">
                                  <Edit className="w-4 h-4" />
                                  <span className="sr-only">Edit</span>
                                </Button>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="w-8 h-8 text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600"
                                >
                                  <Trash2 className="w-4 h-4" />
                                  <span className="sr-only">Delete</span>
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline" size="sm">
                      Previous
                    </Button>
                    <Button variant="outline" size="sm">
                      Next
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>

              <TabsContent value="activities">
                <Card>
                  <CardHeader>
                    <CardTitle>Activities</CardTitle>
                    <CardDescription>Manage all downloadable activities for kids.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Upload Date</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {activities.map((activity) => (
                          <TableRow key={activity.id}>
                            <TableCell className="font-medium">{activity.title}</TableCell>
                            <TableCell>{activity.type}</TableCell>
                            <TableCell>{activity.date}</TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button variant="outline" size="icon" className="w-8 h-8">
                                  <Edit className="w-4 h-4" />
                                  <span className="sr-only">Edit</span>
                                </Button>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="w-8 h-8 text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600"
                                >
                                  <Trash2 className="w-4 h-4" />
                                  <span className="sr-only">Delete</span>
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline" size="sm">
                      Previous
                    </Button>
                    <Button variant="outline" size="sm">
                      Next
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
