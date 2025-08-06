"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { language } = useLanguage()

  const content = {
    uz: {
      title: "Mijozlarimiz Fikri",
      subtitle: "Bizning xizmatlarimizdan mamnun mijozlarning sharhlari",
      testimonials: [
        {
          name: "Akmal Karimov",
          role: "Biznesmen",
          image: "/placeholder.svg?height=80&width=80",
          rating: 5,
          text: "KhonitCars dan Mercedes sotib oldim. Xizmat a'lo darajada, narx ham qulay edi. Barcha jarayonlar tez va professional tarzda amalga oshirildi.",
          location: "Toshkent",
        },
        {
          name: "Dilnoza Abdullayeva",
          role: "Shifokor",
          image: "/placeholder.svg?height=80&width=80",
          rating: 5,
          text: "BMW ijaraga oldim. Mashina ideal holatda, hech qanday muammo bo'lmadi. Albatta yana murojaat qilaman.",
          location: "Samarqand",
        },
        {
          name: "Bobur Toshmatov",
          role: "IT Mutaxassis",
          image: "/placeholder.svg?height=80&width=80",
          rating: 5,
          text: "Tesla Model S sotib oldim. AI yordamchisi juda foydali bo'ldi, to'g'ri mashinani tanlashda yordam berdi.",
          location: "Toshkent",
        },
      ],
    },
    ru: {
      title: "Отзывы Клиентов",
      subtitle: "Отзывы довольных клиентов о наших услугах",
      testimonials: [
        {
          name: "Акмал Каримов",
          role: "Бизнесмен",
          image: "/placeholder.svg?height=80&width=80",
          rating: 5,
          text: "Купил Mercedes в KhonitCars. Сервис на высшем уровне, цена тоже приемлемая. Все процессы прошли быстро и профессионально.",
          location: "Ташкент",
        },
        {
          name: "Дильноза Абдуллаева",
          role: "Врач",
          image: "/placeholder.svg?height=80&width=80",
          rating: 5,
          text: "Взяла BMW в аренду. Машина в идеальном состоянии, никаких проблем не было. Обязательно обращусь снова.",
          location: "Самарканд",
        },
        {
          name: "Бобур Тошматов",
          role: "IT Специалист",
          image: "/placeholder.svg?height=80&width=80",
          rating: 5,
          text: "Купил Tesla Model S. AI-помощник очень полезен, помог выбрать правильную машину.",
          location: "Ташкент",
        },
      ],
    },
    en: {
      title: "Customer Reviews",
      subtitle: "Reviews from satisfied customers about our services",
      testimonials: [
        {
          name: "Akmal Karimov",
          role: "Businessman",
          image: "/placeholder.svg?height=80&width=80",
          rating: 5,
          text: "Bought Mercedes from KhonitCars. Service is top-notch, price was also reasonable. All processes were fast and professional.",
          location: "Tashkent",
        },
        {
          name: "Dilnoza Abdullayeva",
          role: "Doctor",
          image: "/placeholder.svg?height=80&width=80",
          rating: 5,
          text: "Rented BMW. Car was in perfect condition, no problems at all. Will definitely contact again.",
          location: "Samarkand",
        },
        {
          name: "Bobur Toshmatov",
          role: "IT Specialist",
          image: "/placeholder.svg?height=80&width=80",
          rating: 5,
          text: "Bought Tesla Model S. AI assistant was very helpful, helped choose the right car.",
          location: "Tashkent",
        },
      ],
    },
  }

  const c = content[language]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % c.testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [c.testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % c.testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + c.testimonials.length) % c.testimonials.length)
  }

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{c.title}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">{c.subtitle}</p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-2xl">
            <CardContent className="p-8">
              <div className="text-center">
                <Quote className="w-12 h-12 text-emerald-600 mx-auto mb-6" />

                <div className="mb-6">
                  <Image
                    src={c.testimonials[currentIndex].image || "/placeholder.svg"}
                    alt={c.testimonials[currentIndex].name}
                    width={80}
                    height={80}
                    className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-emerald-200 dark:border-emerald-800"
                  />

                  <div className="flex justify-center mb-4">
                    {Array.from({ length: c.testimonials[currentIndex].rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                <blockquote className="text-xl text-gray-700 dark:text-gray-300 mb-6 italic leading-relaxed">
                  "{c.testimonials[currentIndex].text}"
                </blockquote>

                <div className="text-center">
                  <h4 className="font-bold text-lg text-gray-900 dark:text-white">
                    {c.testimonials[currentIndex].name}
                  </h4>
                  <p className="text-emerald-600 dark:text-emerald-400 font-medium">
                    {c.testimonials[currentIndex].role}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{c.testimonials[currentIndex].location}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="sm"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
            onClick={prevTestimonial}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
            onClick={nextTestimonial}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {c.testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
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
