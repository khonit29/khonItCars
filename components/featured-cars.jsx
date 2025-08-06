"use client"

import React, { useState } from "react"
import { Button } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Heart, Eye, Star, Fuel, Calendar, Settings } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const featuredCars = [
  {
    id: 1,
    title: "Mercedes-Benz S-Class 2024",
    price: "$89,900",
    originalPrice: "$95,000",
    image: "/placeholder.svg?height=300&width=400",
    year: "2024",
    mileage: "0 km",
    fuel: "Benzin",
    transmission: "Avtomatik",
    rating: 4.9,
    reviews: 156,
    isNew: true,
    isFeatured: true,
    location: "Toshkent",
    dealer: "Premium Motors",
  },
  {
    id: 2,
    title: "BMW X5 2023",
    price: "$75,500",
    originalPrice: "$82,000",
    image: "/placeholder.svg?height=300&width=400",
    year: "2023",
    mileage: "15,000 km",
    fuel: "Benzin",
    transmission: "Avtomatik",
    rating: 4.8,
    reviews: 89,
    isNew: false,
    isFeatured: true,
    location: "Toshkent",
    dealer: "BMW Center",
  },
  {
    id: 3,
    title: "Tesla Model S 2024",
    price: "$82,000",
    originalPrice: null,
    image: "/placeholder.svg?height=300&width=400",
    year: "2024",
    mileage: "0 km",
    fuel: "Elektr",
    transmission: "Avtomatik",
    rating: 4.9,
    reviews: 234,
    isNew: true,
    isFeatured: true,
    location: "Toshkent",
    dealer: "Tesla Toshkent",
  },
  {
    id: 4,
    title: "Toyota Camry 2023",
    price: "$35,000",
    originalPrice: "$38,000",
    image: "/placeholder.svg?height=300&width=400",
    year: "2023",
    mileage: "8,500 km",
    fuel: "Hybrid",
    transmission: "CVT",
    rating: 4.7,
    reviews: 67,
    isNew: false,
    isFeatured: false,
    location: "Samarqand",
    dealer: "Toyota Samarqand",
  },
]

export function FeaturedCars() {
  const [favorites, setFavorites] = useState([])

  const toggleFavorite = (carId) => {
    setFavorites((prev) =>
      prev.includes(carId) ? prev.filter((id) => id !== carId) : [...prev, carId]
    )
  }

  return (
    <section className="py-16 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Tavsiya Etiladigan Mashinalar
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Eng yaxshi takliflar va mashhur modellar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCars.map((car) => (
            <Card
              key={car.id}
              className="group hover:shadow-xl transition-all duration-300 overflow-hidden bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            >
              <div className="relative">
                <Image
                  src={car.image || "/placeholder.svg"}
                  alt={car.title}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {car.isNew && (
                    <Badge className="bg-green-600 text-white">Yangi</Badge>
                  )}
                  {car.isFeatured && (
                    <Badge className="bg-yellow-600 text-white">Tavsiya</Badge>
                  )}
                </div>

                {/* Actions */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    className={`w-8 h-8 p-0 ${
                      favorites.includes(car.id)
                        ? "bg-red-500 text-white hover:bg-red-600"
                        : "bg-white/80 hover:bg-white"
                    }`}
                    onClick={() => toggleFavorite(car.id)}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        favorites.includes(car.id) ? "fill-current" : ""
                      }`}
                    />
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="w-8 h-8 p-0 bg-white/80 hover:bg-white"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>

                {/* Price Badge */}
                <div className="absolute bottom-3 left-3">
                  <div className="bg-emerald-600 text-white px-3 py-1 rounded-full">
                    <span className="font-bold">{car.price}</span>
                    {car.originalPrice && (
                      <span className="text-xs line-through ml-2 opacity-75">
                        {car.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="mb-3">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1 line-clamp-1">
                    {car.title}
                  </h3>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="font-medium">{car.rating}</span>
                    <span className="mx-1">•</span>
                    <span>{car.reviews} sharh</span>
                  </div>
                </div>

                {/* Car Details */}
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 dark:text-gray-400 mb-4">
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {car.year}
                  </div>
                  <div className="flex items-center">
                    <Settings className="w-3 h-3 mr-1" />
                    {car.mileage}
                  </div>
                  <div className="flex items-center">
                    <Fuel className="w-3 h-3 mr-1" />
                    {car.fuel}
                  </div>
                  <div className="flex items-center">
                    <Settings className="w-3 h-3 mr-1" />
                    {car.transmission}
                  </div>
                </div>

                {/* Location & Dealer */}
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                  <div>
                    {car.location} • {car.dealer}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Link href={`/cars/${car.id}`} className="flex-1">
                    <Button
                      size="sm"
                      className="w-full bg-emerald-600 hover:bg-emerald-700"
                    >
                      Batafsil
                    </Button>
                  </Link>
                  <Button size="sm" variant="outline" className="bg-transparent">
                    Qo'ng'iroq
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="px-8 bg-transparent">
            Barcha mashinalarni ko'rish
          </Button>
        </div>
      </div>
    </section>
  )
}
