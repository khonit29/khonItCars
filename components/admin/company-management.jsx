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
  Building,
  MapPin,
  Phone,
  Mail,
  Car,
  Star,
  Calendar,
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

const companies = [
  {
    id: 1,
    name: "Mercedes-Benz Toshkent",
    type: "dealer",
    status: "active",
    location: "Toshkent, Chilonzor tumani",
    phone: "+998 71 123 45 67",
    email: "info@mercedes-tashkent.uz",
    carsCount: 45,
    rating: 4.8,
    reviews: 234,
    joinedAt: "2023-01-15",
    logo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "BMW Samarqand",
    type: "dealer",
    status: "active",
    location: "Samarqand, Registon ko'chasi",
    phone: "+998 66 234 56 78",
    email: "contact@bmw-samarkand.uz",
    carsCount: 32,
    rating: 4.7,
    reviews: 189,
    joinedAt: "2023-02-20",
    logo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Tesla Center Uzbekistan",
    type: "dealer",
    status: "active",
    location: "Toshkent, Yunusobod tumani",
    phone: "+998 71 345 67 89",
    email: "info@tesla-uzbekistan.uz",
    carsCount: 18,
    rating: 4.9,
    reviews: 156,
    joinedAt: "2023-03-10",
    logo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    name: "Audi Buxoro",
    type: "dealer",
    status: "pending",
    location: "Buxoro, Markaziy ko'cha",
    phone: "+998 65 456 78 90",
    email: "sales@audi-bukhara.uz",
    carsCount: 0,
    rating: 0,
    reviews: 0,
    joinedAt: "2024-01-05",
    logo: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    name: "Toyota Andijon",
    type: "dealer",
    status: "active",
    location: "Andijon, Bobur ko'chasi",
    phone: "+998 74 567 89 01",
    email: "info@toyota-andijan.uz",
    carsCount: 67,
    rating: 4.6,
    reviews: 298,
    joinedAt: "2022-11-30",
    logo: "/placeholder.svg?height=40&width=40",
  },
];

export function CompanyManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || company.status === statusFilter;
    const matchesType = typeFilter === "all" || company.type === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Faol</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Kutilmoqda</Badge>;
      case "inactive":
        return <Badge className="bg-red-100 text-red-800">Nofaol</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getTypeBadge = (type) => {
    switch (type) {
      case "dealer":
        return <Badge className="bg-blue-100 text-blue-800">Diler</Badge>;
      case "rental":
        return <Badge className="bg-purple-100 text-purple-800">Ijara</Badge>;
      default:
        return <Badge variant="secondary">{type}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* The rest of your component remains unchanged */}
    </div>
  );
}