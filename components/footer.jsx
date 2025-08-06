"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin, Send } from "lucide-react"
import { useLanguage } from "../contexts/language-context"

export function Footer() {
  const { language } = useLanguage()

  const content = {
    uz: {
      description:
        "O'zbekistondagi eng yaxshi avtomobil saloni. Yangi va ishlatilgan mashinalar, professional xizmat va qulay narxlar.",
      quickLinks: "Tezkor Havolalar",
      services: "Xizmatlar",
      contact: "Aloqa",
      newsletter: "Yangiliklar",
      newsletterText: "Eng yangi takliflar va yangiliklar uchun obuna bo'ling",
      subscribe: "Obuna bo'lish",
      emailPlaceholder: "Email manzilingiz",
      address: "Toshkent sh., Amir Temur ko'chasi 108",
      phone: "+998 90 123 45 67",
      email: "info@khonitcars.uz",
      workingHours: "Ish vaqti: 9:00 - 21:00",
      copyright: "© 2024 KhonitCars. Barcha huquqlar himoyalangan.",
      links: {
        home: "Bosh sahifa",
        cars: "Mashinalar",
        rental: "Ijara",
        museum: "Muzey",
        blog: "Blog",
        about: "Biz haqimizda",
        contact: "Aloqa",
        privacy: "Maxfiylik siyosati",
        terms: "Foydalanish shartlari",
      },
      servicesList: {
        carSales: "Mashina sotish",
        carRental: "Mashina ijarasi",
        carService: "Texnik xizmat",
        insurance: "Sug'urta",
        financing: "Kredit",
        tradeIn: "Trade-in",
      },
    },
    ru: {
      description:
        "Лучший автосалон в Узбекистане. Новые и подержанные автомобили, профессиональный сервис и доступные цены.",
      quickLinks: "Быстрые Ссылки",
      services: "Услуги",
      contact: "Контакты",
      newsletter: "Новости",
      newsletterText: "Подпишитесь на последние предложения и новости",
      subscribe: "Подписаться",
      emailPlaceholder: "Ваш email",
      address: "г. Ташкент, ул. Амира Темура 108",
      phone: "+998 90 123 45 67",
      email: "info@khonitcars.uz",
      workingHours: "Рабочие часы: 9:00 - 21:00",
      copyright: "© 2024 KhonitCars. Все права защищены.",
      links: {
        home: "Главная",
        cars: "Автомобили",
        rental: "Аренда",
        museum: "Музей",
        blog: "Блог",
        about: "О нас",
        contact: "Контакты",
        privacy: "Политика конфиденциальности",
        terms: "Условия использования",
      },
      servicesList: {
        carSales: "Продажа автомобилей",
        carRental: "Аренда автомобилей",
        carService: "Техническое обслуживание",
        insurance: "Страхование",
        financing: "Кредитование",
        tradeIn: "Trade-in",
      },
    },
    en: {
      description:
        "The best car dealership in Uzbekistan. New and used cars, professional service and affordable prices.",
      quickLinks: "Quick Links",
      services: "Services",
      contact: "Contact",
      newsletter: "Newsletter",
      newsletterText: "Subscribe for the latest offers and news",
      subscribe: "Subscribe",
      emailPlaceholder: "Your email",
      address: "Tashkent, Amir Temur Street 108",
      phone: "+998 90 123 45 67",
      email: "info@khonitcars.uz",
      workingHours: "Working hours: 9:00 - 21:00",
      copyright: "© 2024 KhonitCars. All rights reserved.",
      links: {
        home: "Home",
        cars: "Cars",
        rental: "Rental",
        museum: "Museum",
        blog: "Blog",
        about: "About us",
        contact: "Contact",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
      },
      servicesList: {
        carSales: "Car Sales",
        carRental: "Car Rental",
        carService: "Car Service",
        insurance: "Insurance",
        financing: "Financing",
        tradeIn: "Trade-in",
      },
    },
  }

  const c = content[language]

  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Image src="/images/khonitcars-logo.png" alt="KhonitCars" width={40} height={40} className="w-10 h-10" />
              <span className="text-xl font-bold text-emerald-400">KhonitCars</span>
            </Link>
            <p className="text-gray-400 leading-relaxed">{c.description}</p>

            {/* Social Media */}
            <div className="flex space-x-4">
              <Button size="sm" variant="ghost" className="w-10 h-10 p-0 hover:bg-emerald-600">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button size="sm" variant="ghost" className="w-10 h-10 p-0 hover:bg-emerald-600">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button size="sm" variant="ghost" className="w-10 h-10 p-0 hover:bg-emerald-600">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button size="sm" variant="ghost" className="w-10 h-10 p-0 hover:bg-emerald-600">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-emerald-400">{c.quickLinks}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.links.home}
                </Link>
              </li>
              <li>
                <Link href="/cars" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.links.cars}
                </Link>
              </li>
              <li>
                <Link href="/rental" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.links.rental}
                </Link>
              </li>
              <li>
                <Link href="/museum" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.links.museum}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.links.blog}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.links.about}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-emerald-400">{c.services}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services/sales" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.servicesList.carSales}
                </Link>
              </li>
              <li>
                <Link href="/services/rental" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.servicesList.carRental}
                </Link>
              </li>
              <li>
                <Link href="/services/service" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.servicesList.carService}
                </Link>
              </li>
              <li>
                <Link href="/services/insurance" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.servicesList.insurance}
                </Link>
              </li>
              <li>
                <Link href="/services/financing" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.servicesList.financing}
                </Link>
              </li>
              <li>
                <Link href="/services/trade-in" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  {c.servicesList.tradeIn}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-emerald-400">{c.contact}</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-400 mt-0.5" />
                <span className="text-gray-400 text-sm">{c.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-emerald-400" />
                <span className="text-gray-400 text-sm">{c.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-emerald-400" />
                <span className="text-gray-400 text-sm">{c.email}</span>
              </div>
              <p className="text-gray-400 text-sm">{c.workingHours}</p>
            </div>

            {/* Newsletter */}
            <div className="space-y-3">
              <h4 className="font-semibold text-emerald-400">{c.newsletter}</h4>
              <p className="text-gray-400 text-sm">{c.newsletterText}</p>
              <div className="flex space-x-2">
                <Input
                  placeholder={c.emailPlaceholder}
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                />
                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">{c.copyright}</p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">
                {c.links.privacy}
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">
                {c.links.terms}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
