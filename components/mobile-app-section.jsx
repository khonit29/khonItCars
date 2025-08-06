"use client"

import { Button } from "../components/ui/button"
import { Smartphone, Download, Star, Shield, Clock, MapPin } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "../contexts/language-context"

export function MobileAppSection() {
  const { language } = useLanguage()

  const content = {
    uz: {
      title: "Mobil Ilovamizni Yuklab Oling",
      subtitle: "Har qanday joyda mashinalarni qidiring va boshqaring",
      downloadText: "Bepul yuklab oling va barcha imkoniyatlardan foydalaning",
      features: [
        {
          icon: <Smartphone className="w-6 h-6" />,
          title: "Oson Qidiruv",
          description: "Mashinalarni tez va oson qidiring",
        },
        {
          icon: <MapPin className="w-6 h-6" />,
          title: "Joylashuv Xizmati",
          description: "Yaqin atrofdagi mashinalarni toping",
        },
        {
          icon: <Clock className="w-6 h-6" />,
          title: "24/7 Qo'llab-quvvatlash",
          description: "Har doim yordam olish imkoniyati",
        },
        {
          icon: <Shield className="w-6 h-6" />,
          title: "Xavfsiz To'lovlar",
          description: "Himoyalangan to'lov tizimi",
        },
      ],
      appStore: "App Store",
      googlePlay: "Google Play",
      rating: "4.8 yulduz reyting",
      downloads: "50,000+ yuklab olish",
    },
    ru: {
      title: "Скачайте Наше Мобильное Приложение",
      subtitle: "Ищите и управляйте автомобилями в любом месте",
      downloadText: "Скачайте бесплатно и пользуйтесь всеми возможностями",
      features: [
        {
          icon: <Smartphone className="w-6 h-6" />,
          title: "Легкий Поиск",
          description: "Быстро и легко ищите автомобили",
        },
        {
          icon: <MapPin className="w-6 h-6" />,
          title: "Геолокация",
          description: "Найдите автомобили поблизости",
        },
        {
          icon: <Clock className="w-6 h-6" />,
          title: "24/7 Поддержка",
          description: "Возможность получить помощь в любое время",
        },
        {
          icon: <Shield className="w-6 h-6" />,
          title: "Безопасные Платежи",
          description: "Защищенная платежная система",
        },
      ],
      appStore: "App Store",
      googlePlay: "Google Play",
      rating: "4.8 звезд рейтинг",
      downloads: "50,000+ загрузок",
    },
    en: {
      title: "Download Our Mobile App",
      subtitle: "Search and manage cars anywhere",
      downloadText: "Download for free and use all features",
      features: [
        {
          icon: <Smartphone className="w-6 h-6" />,
          title: "Easy Search",
          description: "Search cars quickly and easily",
        },
        {
          icon: <MapPin className="w-6 h-6" />,
          title: "Location Service",
          description: "Find cars nearby",
        },
        {
          icon: <Clock className="w-6 h-6" />,
          title: "24/7 Support",
          description: "Get help anytime",
        },
        {
          icon: <Shield className="w-6 h-6" />,
          title: "Secure Payments",
          description: "Protected payment system",
        },
      ],
      appStore: "App Store",
      googlePlay: "Google Play",
      rating: "4.8 star rating",
      downloads: "50,000+ downloads",
    },
  }

  const c = content[language]

  return (
    <section className="py-16 bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white">{c.title}</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">{c.subtitle}</p>
              <p className="text-gray-600 dark:text-gray-400">{c.downloadText}</p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {c.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-black hover:bg-gray-800 text-white flex items-center justify-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-sm font-semibold">{c.appStore}</div>
                </div>
              </Button>

              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white flex items-center justify-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="text-sm font-semibold">{c.googlePlay}</div>
                </div>
              </Button>
            </div>

            {/* App Stats */}
            <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span>{c.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Download className="w-4 h-4" />
                <span>{c.downloads}</span>
              </div>
            </div>
          </div>

          {/* Right Content - App Preview */}
          <div className="relative">
            <div className="relative z-10">
              <Image
                src="/placeholder.svg?height=600&width=300"
                alt="KhonitCars Mobile App"
                width={300}
                height={600}
                className="mx-auto max-w-sm w-full h-auto"
              />
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -left-4 bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">Live</span>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-emerald-600 text-white p-3 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="text-lg font-bold">4.8⭐</div>
                <div className="text-xs">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
