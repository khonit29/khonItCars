"use client"

import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Search, Play, Star, Users, Car } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "../contexts/language-context"

export function HeroSection() {
  const { t, language } = useLanguage()

  const content = {
    uz: {
      title: "O'zbekistondagi Eng Yaxshi",
      titleHighlight: "Avtomobil Saloni",
      subtitle:
        "Yangi va ishlatilgan mashinalar, professional xizmat va qulay narxlar. Orzuingizdagi mashinani bizda toping!",
      searchPlaceholder: "Mashina qidirish...",
      searchButton: "Qidirish",
      watchVideo: "Video Ko'rish",
      stats: {
        cars: "5000+ Mashinalar",
        customers: "10000+ Mijozlar",
        experience: "15+ Yil Tajriba",
        rating: "4.9 Reyting",
      },
    },
    ru: {
      title: "Лучший Автосалон",
      titleHighlight: "в Узбекистане",
      subtitle:
        "Новые и подержанные автомобили, профессиональный сервис и доступные цены. Найдите автомобиль своей мечты у нас!",
      searchPlaceholder: "Поиск автомобиля...",
      searchButton: "Поиск",
      watchVideo: "Смотреть Видео",
      stats: {
        cars: "5000+ Автомобилей",
        customers: "10000+ Клиентов",
        experience: "15+ Лет Опыта",
        rating: "4.9 Рейтинг",
      },
    },
    en: {
      title: "Best Car Dealership",
      titleHighlight: "in Uzbekistan",
      subtitle: "New and used cars, professional service and affordable prices. Find your dream car with us!",
      searchPlaceholder: "Search for cars...",
      searchButton: "Search",
      watchVideo: "Watch Video",
      stats: {
        cars: "5000+ Cars",
        customers: "10000+ Customers",
        experience: "15+ Years Experience",
        rating: "4.9 Rating",
      },
    },
  }

  const c = content[language]

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-emerald-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=100&width=100')] bg-repeat"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                {c.title}
                <span className="block text-emerald-600 dark:text-emerald-400">{c.titleHighlight}</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">{c.subtitle}</p>
            </div>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-4 p-2 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder={c.searchPlaceholder}
                  className="pl-12 h-14 border-0 bg-transparent text-lg focus-visible:ring-0"
                />
              </div>
              <Button size="lg" className="h-14 px-8 bg-emerald-600 hover:bg-emerald-700 text-white">
                <Search className="w-5 h-5 mr-2" />
                {c.searchButton}
              </Button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8">
                Mashinalarni Ko'rish
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-2">
                <Play className="w-5 h-5 mr-2" />
                {c.watchVideo}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-full mb-2 mx-auto">
                  <Car className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{c.stats.cars.split(" ")[0]}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{c.stats.cars.split(" ")[1]}</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full mb-2 mx-auto">
                  <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {c.stats.customers.split(" ")[0]}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{c.stats.customers.split(" ")[1]}</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full mb-2 mx-auto">
                  <Star className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {c.stats.experience.split(" ")[0]}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {c.stats.experience.split(" ")[1]} {c.stats.experience.split(" ")[2]}
                </div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-full mb-2 mx-auto">
                  <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400 fill-current" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{c.stats.rating.split(" ")[0]}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{c.stats.rating.split(" ")[1]}</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="KhonitCars Showroom"
                width={800}
                height={600}
                className="w-full h-auto rounded-2xl shadow-2xl"
                priority
              />
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">24/7 Onlayn</span>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-emerald-600 text-white p-4 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold">15+</div>
                <div className="text-sm">Yil Tajriba</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-20 h-20 bg-emerald-200 dark:bg-emerald-800 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-16 h-16 bg-blue-200 dark:bg-blue-800 rounded-full opacity-20 animate-pulse delay-1000"></div>
    </section>
  )
}
