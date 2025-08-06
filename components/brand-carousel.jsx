"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"

const brands = [
  { name: "Toyota", logo: "/placeholder.svg?height=80&width=120", count: "2,450+ mashinalar" },
  { name: "BMW", logo: "/placeholder.svg?height=80&width=120", count: "1,230+ mashinalar" },
  { name: "Mercedes-Benz", logo: "/placeholder.svg?height=80&width=120", count: "980+ mashinalar" },
  { name: "Audi", logo: "/placeholder.svg?height=80&width=120", count: "756+ mashinalar" },
  { name: "Honda", logo: "/placeholder.svg?height=80&width=120", count: "1,890+ mashinalar" },
  { name: "Hyundai", logo: "/placeholder.svg?height=80&width=120", count: "1,456+ mashinalar" },
  { name: "Tesla", logo: "/placeholder.svg?height=80&width=120", count: "234+ mashinalar" },
  { name: "Volkswagen", logo: "/placeholder.svg?height=80&width=120", count: "567+ mashinalar" },
]

export function BrandCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const router = useRouter()

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % brands.length)
    }, 3000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Mashhur Brendlar</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">Dunyoning eng yaxshi avtomobil brendlari</p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
          {brands.map((brand, index) => (
            <Link key={brand.name} href={`/cars?brand=${brand.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}>
              <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex items-center justify-center h-20">
                    <Image
                      src={brand.logo || "/placeholder.svg"}
                      alt={brand.name}
                      width={120}
                      height={80}
                      className="max-h-16 w-auto object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">{brand.name}</h3>
                  <Badge
                    variant="secondary"
                    className="bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200"
                  >
                    {brand.count}
                  </Badge>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {brands.map((brand, index) => (
                <div key={brand.name} className="w-full flex-shrink-0 px-4">
                  <Link href={`/cars?brand=${brand.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}>
                    <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 cursor-pointer">
                      <CardContent className="p-6 text-center">
                        <div className="mb-4 flex items-center justify-center h-20">
                          <Image
                            src={brand.logo || "/placeholder.svg"}
                            alt={brand.name}
                            width={120}
                            height={80}
                            className="max-h-16 w-auto object-contain"
                          />
                        </div>
                        <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">{brand.name}</h3>
                        <Badge
                          variant="secondary"
                          className="bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200"
                        >
                          {brand.count}
                        </Badge>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {brands.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-emerald-600" : "bg-gray-300 dark:bg-gray-600"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
