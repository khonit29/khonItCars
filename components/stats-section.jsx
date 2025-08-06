"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "../components/ui/card"
import { Car, Users, Award, MapPin, TrendingUp, Shield, Clock, Star } from "lucide-react"
import { useLanguage } from "../contexts/language-context"

export function StatsSection() {
  const [counters, setCounters] = useState([0, 0, 0, 0, 0, 0, 0, 0])
  const { language } = useLanguage()

  const content = {
    uz: {
      title: "Bizning Yutuqlarimiz",
      subtitle: "Raqamlar orqali bizning muvaffaqiyatimizni ko'ring",
      stats: [
        { value: 5000, suffix: "+", label: "Sotilgan Mashinalar", color: "text-emerald-600" },
        { value: 12000, suffix: "+", label: "Baxtli Mijozlar", color: "text-blue-600" },
        { value: 15, suffix: "+", label: "Yillik Tajriba", color: "text-purple-600" },
        { value: 25, suffix: "+", label: "Shahar va Viloyatlar", color: "text-orange-600" },
        { value: 98, suffix: "%", label: "Mijoz Mamnuniyati", color: "text-green-600" },
        { value: 24, suffix: "/7", label: "Xizmat Vaqti", color: "text-red-600" },
        { value: 500, suffix: "+", label: "Brendlar va Modellar", color: "text-indigo-600" },
        { value: 4.9, suffix: "⭐", label: "O'rtacha Reyting", color: "text-yellow-600" },
      ],
    },
    ru: {
      title: "Наши Достижения",
      subtitle: "Посмотрите на наш успех через цифры",
      stats: [
        { value: 5000, suffix: "+", label: "Проданных Автомобилей", color: "text-emerald-600" },
        { value: 12000, suffix: "+", label: "Довольных Клиентов", color: "text-blue-600" },
        { value: 15, suffix: "+", label: "Лет Опыта", color: "text-purple-600" },
        { value: 25, suffix: "+", label: "Городов и Регионов", color: "text-orange-600" },
        { value: 98, suffix: "%", label: "Удовлетворенность Клиентов", color: "text-green-600" },
        { value: 24, suffix: "/7", label: "Время Работы", color: "text-red-600" },
        { value: 500, suffix: "+", label: "Брендов и Моделей", color: "text-indigo-600" },
        { value: 4.9, suffix: "⭐", label: "Средний Рейтинг", color: "text-yellow-600" },
      ],
    },
    en: {
      title: "Our Achievements",
      subtitle: "See our success through numbers",
      stats: [
        { value: 5000, suffix: "+", label: "Cars Sold", color: "text-emerald-600" },
        { value: 12000, suffix: "+", label: "Happy Customers", color: "text-blue-600" },
        { value: 15, suffix: "+", label: "Years Experience", color: "text-purple-600" },
        { value: 25, suffix: "+", label: "Cities and Regions", color: "text-orange-600" },
        { value: 98, suffix: "%", label: "Customer Satisfaction", color: "text-green-600" },
        { value: 24, suffix: "/7", label: "Service Time", color: "text-red-600" },
        { value: 500, suffix: "+", label: "Brands and Models", color: "text-indigo-600" },
        { value: 4.9, suffix: "⭐", label: "Average Rating", color: "text-yellow-600" },
      ],
    },
  }

  const c = content[language]
  const icons = [Car, Users, Award, MapPin, TrendingUp, Clock, Shield, Star]

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps

    const timers = c.stats.map((stat, index) => {
      let currentValue = 0
      const increment = stat.value / steps

      return setInterval(() => {
        currentValue += increment
        if (currentValue >= stat.value) {
          currentValue = stat.value
          clearInterval(timers[index])
        }
        setCounters(prev => {
          const updated = [...prev]
          updated[index] = Math.floor(currentValue)
          return updated
        })
      }, stepDuration)
    })

    return () => {
      timers.forEach(timer => clearInterval(timer))
    }
  }, [c.stats])

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{c.title}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">{c.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {c.stats.map((stat, index) => {
            const Icon = icons[index]
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                    {counters[index]}
                    {stat.suffix}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
