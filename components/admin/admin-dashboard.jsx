"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Car,
  Users,
  Building,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Eye,
  ShoppingCart,
  Calendar,
  MapPin,
  Star,
} from "lucide-react"

const stats = [
  {
    title: "Jami Mashinalar",
    value: "1,245",
    change: "+12%",
    changeType: "increase",
    icon: Car,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    title: "Faol Foydalanuvchilar",
    value: "50,123",
    change: "+8%",
    changeType: "increase",
    icon: Users,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    title: "Kompaniyalar",
    value: "234",
    change: "+3%",
    changeType: "increase",
    icon: Building,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    title: "Oylik Daromad",
    value: "$125,430",
    change: "-2%",
    changeType: "decrease",
    icon: DollarSign,
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
  },
]

const recentActivities = [
  {
    id: 1,
    type: "sale",
    title: "BMW X5 sotildi",
    user: "Aziz Karimov",
    amount: "$75,000",
    time: "2 soat oldin",
    status: "completed",
  },
  {
    id: 2,
    type: "rental",
    title: "Mercedes S-Class ijaraga berildi",
    user: "Malika Tosheva",
    amount: "$200/kun",
    time: "4 soat oldin",
    status: "active",
  },
  {
    id: 3,
    type: "registration",
    title: "Yangi foydalanuvchi ro'yxatdan o'tdi",
    user: "Bobur Rahimov",
    amount: "",
    time: "6 soat oldin",
    status: "new",
  },
  {
    id: 4,
    type: "test_drive",
    title: "Test drive so'rovi",
    user: "Dilshod Alimov",
    amount: "Tesla Model 3",
    time: "8 soat oldin",
    status: "pending",
  },
]

const topCars = [
  {
    id: 1,
    name: "Mercedes-Benz S-Class",
    views: 2450,
    orders: 23,
    rating: 4.9,
    image: "/placeholder.svg?height=60&width=80",
  },
  {
    id: 2,
    name: "BMW X7",
    views: 1890,
    orders: 18,
    rating: 4.8,
    image: "/placeholder.svg?height=60&width=80",
  },
  {
    id: 3,
    name: "Tesla Model S",
    views: 2100,
    orders: 15,
    rating: 4.9,
    image: "/placeholder.svg?height=60&width=80",
  },
  {
    id: 4,
    name: "Audi Q8",
    views: 1650,
    orders: 12,
    rating: 4.7,
    image: "/placeholder.svg?height=60&width=80",
  },
]

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">KHONITCARS boshqaruv paneli</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Bugun
          </Button>
          <Button>Hisobot Yaratish</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    {stat.changeType === "increase" ? (
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        stat.changeType === "increase" ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">o'tgan oyga nisbatan</span>
                  </div>
                </div>
                <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>So'nggi Faoliyat</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        activity.type === "sale"
                          ? "bg-green-100"
                          : activity.type === "rental"
                            ? "bg-blue-100"
                            : activity.type === "registration"
                              ? "bg-purple-100"
                              : "bg-yellow-100"
                      }`}
                    >
                      {activity.type === "sale" && <ShoppingCart className="w-5 h-5 text-green-600" />}
                      {activity.type === "rental" && <Car className="w-5 h-5 text-blue-600" />}
                      {activity.type === "registration" && <Users className="w-5 h-5 text-purple-600" />}
                      {activity.type === "test_drive" && <MapPin className="w-5 h-5 text-yellow-600" />}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.user}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {activity.amount && <p className="font-semibold text-gray-900">{activity.amount}</p>}
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Cars */}
        <Card>
          <CardHeader>
            <CardTitle>Eng Ko'p Ko'rilgan Mashinalar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topCars.map((car, index) => (
                <div key={car.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center">
                      <Car className="w-6 h-6 text-gray-400" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{car.name}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {car.views}
                      </div>
                      <div className="flex items-center">
                        <ShoppingCart className="w-4 h-4 mr-1" />
                        {car.orders}
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-1 text-yellow-400" />
                        {car.rating}
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    #{index + 1}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Tez Amallar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button className="h-20 flex flex-col items-center justify-center space-y-2">
              <Car className="w-6 h-6" />
              <span>Yangi Mashina</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2 bg-transparent"
            >
              <Users className="w-6 h-6" />
              <span>Foydalanuvchi Qo'shish</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2 bg-transparent"
            >
              <Building className="w-6 h-6" />
              <span>Kompaniya Qo'shish</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2 bg-transparent"
            >
              <TrendingUp className="w-6 h-6" />
              <span>Hisobot Ko'rish</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
