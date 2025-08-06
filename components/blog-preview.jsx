"use client"

import { Button } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Calendar, Clock, User, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "../contexts/language-context"

const blogPosts = {
  uz: [
    {
      id: 1,
      title: "2024-yilda eng yaxshi elektr mashinalar",
      excerpt: "Elektr mashinalar bozorida yangi trendlar va eng yaxshi modellar haqida batafsil ma'lumot.",
      image: "/placeholder.svg?height=300&width=400",
      author: "Admin",
      date: "15 Dekabr 2024",
      readTime: "5 daqiqa o'qish",
      category: "Texnologiya",
      slug: "2024-best-electric-cars",
    },
    {
      id: 2,
      title: "Mashina sotib olishda AI yordamchisining afzalliklari",
      excerpt: "Sun'iy intellekt qanday qilib sizga ideal mashinani topishda yordam beradi.",
      image: "/placeholder.svg?height=300&width=400",
      author: "Tech Team",
      date: "12 Dekabr 2024",
      readTime: "7 daqiqa o'qish",
      category: "Maslahatlar",
      slug: "ai-car-buying-assistant",
    },
    {
      id: 3,
      title: "Mashina ijarasi: Nima bilish kerak?",
      excerpt: "Mashina ijarasining barcha jihatları va foydali maslahatlar.",
      image: "/placeholder.svg?height=300&width=400",
      author: "Rental Expert",
      date: "10 Dekabr 2024",
      readTime: "4 daqiqa o'qish",
      category: "Maslahatlar",
      slug: "car-rental-guide",
    },
  ],
  ru: [
    {
      id: 1,
      title: "Лучшие электромобили 2024 года",
      excerpt: "Подробная информация о новых трендах и лучших моделях на рынке электромобилей.",
      image: "/placeholder.svg?height=300&width=400",
      author: "Админ",
      date: "15 Декабря 2024",
      readTime: "5 минут чтения",
      category: "Технологии",
      slug: "2024-best-electric-cars",
    },
    {
      id: 2,
      title: "Преимущества ИИ-помощника при покупке автомобиля",
      excerpt: "Как искусственный интеллект поможет вам найти идеальный автомобиль.",
      image: "/placeholder.svg?height=300&width=400",
      author: "Tech Team",
      date: "12 Декабря 2024",
      readTime: "7 минут чтения",
      category: "Советы",
      slug: "ai-car-buying-assistant",
    },
    {
      id: 3,
      title: "Аренда автомобиля: Что нужно знать?",
      excerpt: "Все аспекты аренды автомобилей и полезные советы.",
      image: "/placeholder.svg?height=300&width=400",
      author: "Эксперт по аренде",
      date: "10 Декабря 2024",
      readTime: "4 минуты чтения",
      category: "Советы",
      slug: "car-rental-guide",
    },
  ],
  en: [
    {
      id: 1,
      title: "Best Electric Cars of 2024",
      excerpt: "Detailed information about new trends and best models in the electric car market.",
      image: "/placeholder.svg?height=300&width=400",
      author: "Admin",
      date: "December 15, 2024",
      readTime: "5 min read",
      category: "Technology",
      slug: "2024-best-electric-cars",
    },
    {
      id: 2,
      title: "Benefits of AI Assistant in Car Buying",
      excerpt: "How artificial intelligence helps you find the perfect car.",
      image: "/placeholder.svg?height=300&width=400",
      author: "Tech Team",
      date: "December 12, 2024",
      readTime: "7 min read",
      category: "Tips",
      slug: "ai-car-buying-assistant",
    },
    {
      id: 3,
      title: "Car Rental: What You Need to Know?",
      excerpt: "All aspects of car rental and useful tips.",
      image: "/placeholder.svg?height=300&width=400",
      author: "Rental Expert",
      date: "December 10, 2024",
      readTime: "4 min read",
      category: "Tips",
      slug: "car-rental-guide",
    },
  ],
}

export function BlogPreview() {
  const { language } = useLanguage()
  const posts = blogPosts[language]

  const titles = {
    uz: {
      title: "So'nggi Maqolalar",
      subtitle: "Avtomobil dunyosidan eng yangi yangiliklar va maslahatlar",
      viewAll: "Barcha maqolalarni ko'rish",
      details: "Batafsil",
    },
    ru: {
      title: "Последние Статьи",
      subtitle: "Самые свежие новости и советы из мира автомобилей",
      viewAll: "Посмотреть все статьи",
      details: "Подробнее",
    },
    en: {
      title: "Latest Articles",
      subtitle: "Latest news and tips from the automotive world",
      viewAll: "View all articles",
      details: "Details",
    },
  }

  const t = titles[language]

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t.title}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Card
              key={post.id}
              className="group hover:shadow-xl transition-all duration-300 overflow-hidden bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            >
              <div className="relative">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-emerald-600 text-white">{post.category}</Badge>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <User className="w-4 h-4 mr-1" />
                  <span className="mr-4">{post.author}</span>
                  <Calendar className="w-4 h-4 mr-1" />
                  <span className="mr-4">{post.date}</span>
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{post.readTime}</span>
                </div>

                <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{post.excerpt}</p>

                <Link href={`/blog/${post.slug}`}>
                  <Button variant="outline" className="w-full group bg-transparent">
                    {t.details}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/blog">
            <Button size="lg" variant="outline" className="px-8 bg-transparent">
              {t.viewAll}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
