"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  MoreHorizontal,
  LibraryIcon as Museum,
  Calendar,
  Image,
  Video,
  FileText,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const museumItems = [
  {
    id: 1,
    name: "Ford Model T (1908)",
    period: "1900-1930",
    brand: "Ford",
    year: 1908,
    category: "Pioneer",
    status: "published",
    images: 12,
    videos: 2,
    views: 5420,
    createdAt: "2024-01-15",
    description: "Dunyodagi birinchi ommaviy ishlab chiqarilgan avtomobil",
  },
  {
    id: 2,
    name: "Mercedes-Benz 300SL Gullwing (1954)",
    period: "1950-1980",
    brand: "Mercedes-Benz",
    year: 1954,
    category: "Klassik",
    status: "published",
    images: 18,
    videos: 3,
    views: 8930,
    createdAt: "2024-01-12",
    description: "Mashhur qanot eshikli sport avtomobili",
  },
  {
    id: 3,
    name: "Rolls-Royce Silver Ghost (1906)",
    period: "1900-1930",
    brand: "Rolls-Royce",
    year: 1906,
    category: "Hashamatli",
    status: "draft",
    images: 8,
    videos: 1,
    views: 2340,
    createdAt: "2024-01-10",
    description: "Dunyodagi eng yaxshi avtomobil deb atalgan",
  },
  {
    id: 4,
    name: "Ferrari 250 GTO (1962)",
    period: "1950-1980",
    brand: "Ferrari",
    year: 1962,
    category: "Sport",
    status: "published",
    images: 25,
    videos: 4,
    views: 12450,
    createdAt: "2024-01-08",
    description: "Eng qimmat va noyob Ferrari modellaridan biri",
  },
  {
    id: 5,
    name: "Volkswagen Beetle (1938)",
    period: "1930-1950",
    brand: "Volkswagen",
    year: 1938,
    category: "Xalq avtomobili",
    status: "published",
    images: 15,
    videos: 2,
    views: 6780,
    createdAt: "2024-01-05",
    description: "Dunyodagi eng ko'p sotilgan avtomobil",
  },
];

export function MuseumManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [periodFilter, setPeriodFilter] = useState("all");

  const filteredItems = museumItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const matchesPeriod = periodFilter === "all" || item.period === periodFilter;

    return matchesSearch && matchesStatus && matchesPeriod;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case "published":
        return <Badge className="bg-green-100 text-green-800">Nashr etilgan</Badge>;
      case "draft":
        return <Badge className="bg-yellow-100 text-yellow-800">Qoralama</Badge>;
      case "archived":
        return <Badge className="bg-gray-100 text-gray-800">Arxivlangan</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getCategoryBadge = (category) => {
    const colors = {
      Pioneer: "bg-purple-100 text-purple-800",
      Klassik: "bg-blue-100 text-blue-800",
      Sport: "bg-red-100 text-red-800",
      Hashamatli: "bg-yellow-100 text-yellow-800",
      "Xalq avtomobili": "bg-green-100 text-green-800",
    };
    return <Badge className={colors[category] || "bg-gray-100 text-gray-800"}>{category}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* You can now use this JSX component as-is in a `.jsx` file */}
    </div>
  );
}
