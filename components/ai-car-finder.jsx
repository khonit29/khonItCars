"use client"

import React, { useState } from "react"
import { Button } from "../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { MessageCircle, Send, Bot, User, Sparkles } from "lucide-react"
import { useLanguage } from "../contexts/language-context"

export function AICarFinder() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { t, language } = useLanguage()

  // Mock AI responses based on language
  const getAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()

    const responses = {
      uz: {
        greeting:
          "Salom! Men sizga ideal mashinani topishda yordam beraman. Qanday mashina qidiryapsiz?",
        budget:
          "Byudjetingiz qancha? Men sizga mos narxdagi mashinalarni tavsiya qilaman.",
        luxury:
          "Hashamatli mashinalar uchun Mercedes S-Class, BMW 7 Series yoki Audi A8 ni tavsiya qilaman.",
        electric:
          "Elektr mashinalar uchun Tesla Model S, BMW iX yoki Audi e-tron ni ko'rib chiqing.",
        family:
          "Oilaviy mashinalar uchun Toyota Camry, Honda Accord yoki Volkswagen Passat ideal.",
        sport:
          "Sport mashinalar uchun BMW M3, Mercedes AMG yoki Porsche 911 ni tavsiya qilaman.",
        default:
          "Sizning so'rovingiz bo'yicha eng yaxshi variantlarni taklif qilaman. Qo'shimcha ma'lumot bering.",
      },
      ru: {
        greeting: "Привет! Я помогу вам найти идеальный автомобиль. Какую машину вы ищете?",
        budget:
          "Какой у вас бюджет? Я порекомендую автомобили в подходящем ценовом диапазоне.",
        luxury:
          "Для роскошных автомобилей рекомендую Mercedes S-Class, BMW 7 Series или Audi A8.",
        electric:
          "Для электромобилей рассмотрите Tesla Model S, BMW iX или Audi e-tron.",
        family:
          "Для семейных автомобилей идеальны Toyota Camry, Honda Accord или Volkswagen Passat.",
        sport:
          "Для спортивных автомобилей рекомендую BMW M3, Mercedes AMG или Porsche 911.",
        default:
          "По вашему запросу предложу лучшие варианты. Предоставьте дополнительную информацию.",
      },
      en: {
        greeting: "Hello! I'll help you find the perfect car. What kind of car are you looking for?",
        budget: "What's your budget? I'll recommend cars in the right price range.",
        luxury:
          "For luxury cars, I recommend Mercedes S-Class, BMW 7 Series, or Audi A8.",
        electric:
          "For electric cars, consider Tesla Model S, BMW iX, or Audi e-tron.",
        family:
          "For family cars, Toyota Camry, Honda Accord, or Volkswagen Passat are ideal.",
        sport:
          "For sports cars, I recommend BMW M3, Mercedes AMG, or Porsche 911.",
        default:
          "I'll suggest the best options for your request. Please provide more details.",
      },
    }

    const langResponses = responses[language]

    if (
      lowerMessage.includes("salom") ||
      lowerMessage.includes("hello") ||
      lowerMessage.includes("привет")
    ) {
      return langResponses.greeting
    }
    if (
      lowerMessage.includes("narx") ||
      lowerMessage.includes("price") ||
      lowerMessage.includes("цена") ||
      lowerMessage.includes("budget")
    ) {
      return langResponses.budget
    }
    if (
      lowerMessage.includes("hashamat") ||
      lowerMessage.includes("luxury") ||
      lowerMessage.includes("роскош")
    ) {
      return langResponses.luxury
    }
    if (
      lowerMessage.includes("elektr") ||
      lowerMessage.includes("electric") ||
      lowerMessage.includes("электр")
    ) {
      return langResponses.electric
    }
    if (
      lowerMessage.includes("oila") ||
      lowerMessage.includes("family") ||
      lowerMessage.includes("семейн")
    ) {
      return langResponses.family
    }
    if (lowerMessage.includes("sport") || lowerMessage.includes("спорт")) {
      return langResponses.sport
    }

    return langResponses.default
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = {
      id: Date.now().toString(),
      text: input,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(input),
        isUser: false,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsLoading(false)
    }, 1000)
  }

  return (
    <section className="py-16 bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-emerald-600 mr-2" />
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
              AI Mashina Tanlash
            </h2>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Sun'iy intellekt yordamida ideal mashinangizni toping
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-2xl">
            <CardHeader className="border-b border-gray-200 dark:border-gray-700">
              <CardTitle className="flex items-center text-emerald-600">
                <Bot className="w-6 h-6 mr-2" />
                AI Mashina Konsultanti
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {/* Chat Messages */}
              <div className="h-96 overflow-y-auto p-6 space-y-4">
                {messages.length === 0 && (
                  <div className="text-center py-12">
                    <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">
                      Salom! Men sizga ideal mashinani topishda yordam beraman.
                      Savolingizni yozing!
                    </p>
                  </div>
                )}

                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${
                        message.isUser ? "flex-row-reverse space-x-reverse" : ""
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.isUser
                            ? "bg-emerald-600 text-white"
                            : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                        }`}
                      >
                        {message.isUser ? (
                          <User className="w-4 h-4" />
                        ) : (
                          <Bot className="w-4 h-4" />
                        )}
                      </div>
                      <div
                        className={`px-4 py-2 rounded-lg ${
                          message.isUser
                            ? "bg-emerald-600 text-white"
                            : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <Bot className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input Form */}
              <div className="border-t border-gray-200 dark:border-gray-700 p-4">
                <form onSubmit={handleSubmit} className="flex space-x-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Mashinangiz haqida savol yozing..."
                    className="flex-1"
                    disabled={isLoading}
                  />
                  <Button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="bg-emerald-600 hover:bg-emerald-700"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
