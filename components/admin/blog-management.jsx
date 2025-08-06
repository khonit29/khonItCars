"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  MoreHorizontal,
  FileText,
  Calendar,
  User,
  TrendingUp,
} from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const blogPosts = [
  {
    id: 1,
    title: "2024-yilda eng yaxshi elektr mashinalar",
    category: "Elektr mashinalar",
    author: "Admin",
    status: "published",
    views: 12450,
    comments: 89,
    publishedAt: "2024-01-15",
    createdAt: "2024-01-10",
    excerpt: "Elektr mashinalar bozorida yangi trendlar va eng yaxshi modellar haqida batafsil ma'lumot.",
  },
  {
    id: 2,
    title: "Mashina sotib olishda AI yordamchisining afzalliklari",
    category: "Texnologiya",
    author: "Tech Team",
    status: "published",
    views: 8930,
    comments: 67,
    publishedAt: "2024-01-12",
    createdAt: "2024-01-08",
    excerpt: "Sun'iy intellekt qanday qilib sizga ideal mashinani topishda yordam beradi.",
  },
  {
    id: 3,
    title: "Mashina ijarasi: Nima bilish kerak?",
    category: "Maslahatlar",
    author: "Rental Expert",
    status: "draft",
    views: 0,
    comments: 0,
    publishedAt: null,
    createdAt: "2024-01-18",
    excerpt: "Mashina ijarasining barcha jihatları va foydali maslahatlar.",
  },
  {
    id: 4,
    title: "Tesla Model 3 vs BMW i4: Batafsil taqqoslash",
    category: "Taqqoslash",
    author: "Car Expert",
    status: "published",
    views: 15670,
    comments: 134,
    publishedAt: "2024-01-08",
    createdAt: "2024-01-05",
    excerpt: "Ikki mashhur elektr sedan o'rtasidagi batafsil taqqoslash.",
  },
  {
    id: 5,
    title: "Avtomobil sug'urtasi: To'liq qo'llanma",
    category: "Sug'urta",
    author: "Insurance Pro",
    status: "scheduled",
    views: 0,
    comments: 0,
    publishedAt: "2024-01-25",
    createdAt: "2024-01-15",
    excerpt: "Avtomobil sug'urtasi haqida bilishingiz kerak bo'lgan barcha ma'lumotlar.",
  },
]

export function BlogManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || post.status === statusFilter
    const matchesCategory = categoryFilter === "all" || post.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case "published":
        return <Badge className="bg-green-100 text-green-800">Nashr etilgan</Badge>
      case "draft":
        return <Badge className="bg-yellow-100 text-yellow-800">Qoralama</Badge>
      case "scheduled":
        return <Badge className="bg-blue-100 text-blue-800">Rejalashtirilgan</Badge>
      case "archived":
        return <Badge className="bg-gray-100 text-gray-800">Arxivlangan</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getCategoryBadge = (category) => {
    const colors = {
      "Elektr mashinalar": "bg-green-100 text-green-800",
      Texnologiya: "bg-blue-100 text-blue-800",
      Maslahatlar: "bg-purple-100 text-purple-800",
      Taqqoslash: "bg-orange-100 text-orange-800",
      "Sug'urta": "bg-red-100 text-red-800",
    }
    return <Badge className={colors[category] || "bg-gray-100 text-gray-800"}>{category}</Badge>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Blog Boshqaruvi</h1>
          <p className="text-gray-600">Maqolalar va yangiliklar kontentini boshqaring</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Yangi Maqola
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Cards go here */}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          {/* Filter UI */}
        </CardContent>
      </Card>

      {/* Blog Posts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Blog Maqolalari ({filteredPosts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Maqola</TableHead>
                <TableHead>Kategoriya</TableHead>
                <TableHead>Muallif</TableHead>
                <TableHead>Holat</TableHead>
                <TableHead>Ko'rishlar</TableHead>
                <TableHead>Izohlar</TableHead>
                <TableHead>Nashr Sanasi</TableHead>
                <TableHead className="text-right">Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPosts.map((post) => (
                <TableRow key={post.id}>
                  {/* Table cells go here */}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
