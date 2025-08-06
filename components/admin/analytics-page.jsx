"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Car,
  DollarSign,
  Eye,
  Download,
  Filter,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const analyticsData = {
  overview: {
    totalUsers: { value: 50123, change: 12.5, trend: "up" },
    totalCars: { value: 1245, change: 8.3, trend: "up" },
    totalRevenue: { value: 125430, change: -2.1, trend: "down" },
    pageViews: { value: 234567, change: 15.7, trend: "up" },
  },
  topCars: [
    { name: "Mercedes-Benz S-Class", views: 12450, orders: 23, conversion: 1.85 },
    { name: "BMW X7", views: 8930, orders: 18, conversion: 2.02 },
    { name: "Tesla Model S", views: 15670, orders: 15, conversion: 0.96 },
    { name: "Audi Q8", views: 6780, orders: 12, conversion: 1.77 },
    { name: "Toyota Camry", views: 11200, orders: 28, conversion: 2.5 },
  ],
  userActivity: [
    { time: "00:00", users: 1200 },
    { time: "04:00", users: 800 },
    { time: "08:00", users: 3200 },
    { time: "12:00", users: 4500 },
    { time: "16:00", users: 3800 },
    { time: "20:00", users: 2900 },
  ],
  searchTrends: [
    { term: "Tesla Model 3", count: 5420, change: 23.5 },
    { term: "BMW X5", count: 4890, change: 12.3 },
    { term: "Mercedes C-Class", count: 4230, change: -5.2 },
    { term: "Audi A4", count: 3670, change: 18.7 },
    { term: "Toyota Camry", count: 3450, change: 8.9 },
  ],
};

export function AnalyticsPage() {
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num.toString();
  };

  const getTrendIcon = (trend) => {
    return trend === "up" ? (
      <TrendingUp className="w-4 h-4 text-green-500" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-500" />
    );
  };

  const getTrendColor = (trend) => {
    return trend === "up" ? "text-green-600" : "text-red-600";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tahlil va Monitoring</h1>
          <p className="text-gray-600">Real-time statistikalar va business intelligence</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select defaultValue="7days">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24hours">Oxirgi 24 soat</SelectItem>
              <SelectItem value="7days">Oxirgi 7 kun</SelectItem>
              <SelectItem value="30days">Oxirgi 30 kun</SelectItem>
              <SelectItem value="90days">Oxirgi 90 kun</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filtr
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Hisobot Yuklab Olish
          </Button>
        </div>
      </div>

      {/* ...the rest of the UI remains unchanged */}
    </div>
  );
}
