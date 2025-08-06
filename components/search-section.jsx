"use client"

import { useState } from "react"
import { Button } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select"
import { Search, Filter, MapPin, DollarSign, Calendar, Fuel } from "lucide-react"
import { useLanguage } from "../contexts/language-context"

export function SearchSection() {
  const [searchFilters, setSearchFilters] = useState({
    brand: "",
    model: "",
    priceMin: "",
    priceMax: "",
    year: "",
    location: "",
    fuelType: "",
  })

  const { language } = useLanguage()

  const content = {
    uz: {
      title: "Ideal Mashinangizni Toping",
      subtitle: "Keng tanlov va qulay qidiruv tizimi bilan",
      brand: "Brend",
      model: "Model",
      priceFrom: "Narx dan",
      priceTo: "Narx gacha",
      year: "Yil",
      location: "Joylashuv",
      fuelType: "Yoqilg'i turi",
      search: "Qidirish",
      advancedSearch: "Kengaytirilgan qidiruv",
      brands: ["Mercedes-Benz", "BMW", "Audi", "Toyota", "Honda"],
      locations: ["Toshkent", "Samarqand", "Buxoro", "Andijon", "Namangan"],
      fuelTypes: ["Benzin", "Dizel", "Elektr", "Hybrid", "Gaz"],
    },
    ru: {
      title: "Найдите Свой Идеальный Автомобиль",
      subtitle: "С широким выбором и удобной системой поиска",
      brand: "Бренд",
      model: "Модель",
      priceFrom: "Цена от",
      priceTo: "Цена до",
      year: "Год",
      location: "Местоположение",
      fuelType: "Тип топлива",
      search: "Поиск",
      advancedSearch: "Расширенный поиск",
      brands: ["Mercedes-Benz", "BMW", "Audi", "Toyota", "Honda"],
      locations: ["Ташкент", "Самарканд", "Бухара", "Андижан", "Наманган"],
      fuelTypes: ["Бензин", "Дизель", "Электро", "Гибрид", "Газ"],
    },
    en: {
      title: "Find Your Perfect Car",
      subtitle: "With wide selection and convenient search system",
      brand: "Brand",
      model: "Model",
      priceFrom: "Price from",
      priceTo: "Price to",
      year: "Year",
      location: "Location",
      fuelType: "Fuel Type",
      search: "Search",
      advancedSearch: "Advanced search",
      brands: ["Mercedes-Benz", "BMW", "Audi", "Toyota", "Honda"],
      locations: ["Tashkent", "Samarkand", "Bukhara", "Andijan", "Namangan"],
      fuelTypes: ["Gasoline", "Diesel", "Electric", "Hybrid", "Gas"],
    },
  }

  const c = content[language]

  return (
    <section className="py-16 bg-white dark:bg-gray-900 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{c.title}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">{c.subtitle}</p>
        </div>

        <Card className="max-w-6xl mx-auto shadow-2xl border-0 bg-white dark:bg-gray-800">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {/* Brand */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  {c.brand}
                </label>
                <Select
                  value={searchFilters.brand}
                  onValueChange={(value) => setSearchFilters({ ...searchFilters, brand: value })}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder={`${c.brand} tanlang`} />
                  </SelectTrigger>
                  <SelectContent>
                    {c.brands.map((brand) => (
                      <SelectItem key={brand} value={brand.toLowerCase()}>
                        {brand}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Model */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  {c.model}
                </label>
                <Input
                  placeholder={`${c.model} kiriting`}
                  className="h-12"
                  value={searchFilters.model}
                  onChange={(e) => setSearchFilters({ ...searchFilters, model: e.target.value })}
                />
              </div>

              {/* Price Range */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                  <DollarSign className="w-4 h-4 mr-2" />
                  {c.priceFrom}
                </label>
                <Input
                  placeholder="$10,000"
                  className="h-12"
                  value={searchFilters.priceMin}
                  onChange={(e) => setSearchFilters({ ...searchFilters, priceMin: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                  <DollarSign className="w-4 h-4 mr-2" />
                  {c.priceTo}
                </label>
                <Input
                  placeholder="$100,000"
                  className="h-12"
                  value={searchFilters.priceMax}
                  onChange={(e) => setSearchFilters({ ...searchFilters, priceMax: e.target.value })}
                />
              </div>

              {/* Year */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {c.year}
                </label>
                <Select
                  value={searchFilters.year}
                  onValueChange={(value) => setSearchFilters({ ...searchFilters, year: value })}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder={`${c.year} tanlang`} />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 10 }, (_, i) => 2024 - i).map((year) => (
                      <SelectItem key={year} value={year.toString()}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {c.location}
                </label>
                <Select
                  value={searchFilters.location}
                  onValueChange={(value) => setSearchFilters({ ...searchFilters, location: value })}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder={`${c.location} tanlang`} />
                  </SelectTrigger>
                  <SelectContent>
                    {c.locations.map((location) => (
                      <SelectItem key={location} value={location.toLowerCase()}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Fuel Type */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                  <Fuel className="w-4 h-4 mr-2" />
                  {c.fuelType}
                </label>
                <Select
                  value={searchFilters.fuelType}
                  onValueChange={(value) => setSearchFilters({ ...searchFilters, fuelType: value })}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder={`${c.fuelType} tanlang`} />
                  </SelectTrigger>
                  <SelectContent>
                    {c.fuelTypes.map((fuel) => (
                      <SelectItem key={fuel} value={fuel.toLowerCase()}>
                        {fuel}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Search Button */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-transparent">Search</label>
                <Button className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white">
                  <Search className="w-5 h-5 mr-2" />
                  {c.search}
                </Button>
              </div>
            </div>

            {/* Advanced Search Toggle */}
            <div className="text-center">
              <Button variant="ghost" className="text-emerald-600 hover:text-emerald-700">
                <Filter className="w-4 h-4 mr-2" />
                {c.advancedSearch}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
