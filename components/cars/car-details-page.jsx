"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Heart, Share2, MapPin, Fuel, Settings, Gauge, Phone, Mail, Star, Eye } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const carDetails = {
  1: {
    id: 1,
    title: "Mercedes-Benz S-Class 2024",
    price: 89900,
    originalPrice: 95000,
    brand: "Mercedes-Benz",
    model: "S-Class",
    year: 2024,
    location: "Toshkent",
    fuel: "Benzin",
    transmission: "Avtomatik",
    mileage: "0 km",
    color: "Qora",
    engine: "3.0L V6 Turbo",
    power: "429 hp",
    images: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
    ],
    views: 1250,
    rating: 4.9,
    badge: "Yangi",
    badgeColor: "bg-green-500",
    description:
      "2024 Mercedes-Benz S-Class - hashamatli sedan avtomobil. Eng so'nggi texnologiyalar va yuqori sifatli materiallar bilan jihozlangan. Avtomatik haydash, massaj o'rindiqlari, premium audio tizim va boshqa ko'plab imkoniyatlar mavjud.",
    features: [
      "Avtomatik haydash",
      "Massaj o'rindiqlari",
      "Premium audio tizim",
      "Panorama tom",
      "Havo suspenziyasi",
      "LED faralar",
      "Wireless charging",
      "360° kamera",
    ],
    dealer: {
      name: "Mercedes-Benz Toshkent",
      phone: "+998 71 123 45 67",
      email: "info@mercedes-tashkent.uz",
      address: "Toshkent, Chilonzor tumani",
      rating: 4.8,
    },
  },
};

export default function CarDetailsPage({ carId }) {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const car = carDetails[carId] || carDetails[1];

  const handleTestDrive = () => {
    router.push(`/test-drive?car=${car.id}&title=${encodeURIComponent(car.title)}`);
  };

  const handleContact = () => {
    window.open(`tel:${car.dealer.phone}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="mb-4">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Orqaga
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Images and Preview */}
        <div>
          <Image
            src={car.images[selectedImage]}
            alt={car.title}
            width={600}
            height={400}
            className="rounded-lg w-full object-cover"
          />
          <div className="flex gap-2 mt-2">
            {car.images.map((img, idx) => (
              <Image
                key={idx}
                src={img}
                alt={`image-${idx}`}
                width={100}
                height={70}
                className={`cursor-pointer rounded-md border ${
                  selectedImage === idx ? "border-blue-500" : "border-transparent"
                }`}
                onClick={() => setSelectedImage(idx)}
              />
            ))}
          </div>
        </div>

        {/* Car Info */}
        <div>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">{car.title}</h2>
              <p className="text-gray-600 flex items-center gap-1">
                <MapPin className="w-4 h-4" /> {car.location}
              </p>
            </div>
            <Badge className={car.badgeColor}>{car.badge}</Badge>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-lg font-semibold text-green-600">${car.price.toLocaleString()}</span>
            <span className="line-through text-gray-400">${car.originalPrice.toLocaleString()}</span>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <Button onClick={handleTestDrive}>Test Drive</Button>
            <Button variant="outline" onClick={handleContact}>
              <Phone className="mr-2 h-4 w-4" /> Aloqa
            </Button>
            <Button variant="ghost" onClick={() => setIsFavorite(!isFavorite)}>
              <Heart className={`mr-1 h-4 w-4 ${isFavorite ? "text-red-500 fill-red-500" : ""}`} />
              Saqlash
            </Button>
            <Button variant="ghost">
              <Share2 className="mr-1 h-4 w-4" /> Ulashish
            </Button>
          </div>

          <div className="flex gap-4 mt-4 text-sm text-gray-600">
            <p className="flex items-center gap-1">
              <Gauge className="w-4 h-4" /> {car.mileage}
            </p>
            <p className="flex items-center gap-1">
              <Fuel className="w-4 h-4" /> {car.fuel}
            </p>
            <p className="flex items-center gap-1">
              <Settings className="w-4 h-4" /> {car.transmission}
            </p>
            <p className="flex items-center gap-1">
              <Eye className="w-4 h-4" /> {car.views} ko‘rish
            </p>
          </div>

          <div className="mt-4">
            <p className="text-gray-700">{car.description}</p>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="features" className="mt-6">
            <TabsList>
              <TabsTrigger value="features">Xususiyatlar</TabsTrigger>
              <TabsTrigger value="dealer">Diler</TabsTrigger>
            </TabsList>
            <TabsContent value="features">
              <ul className="list-disc pl-5 mt-2 text-gray-700">
                {car.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </TabsContent>
            <TabsContent value="dealer">
              <Card>
                <CardContent className="space-y-2 py-4">
                  <p className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-500" />
                    {car.dealer.name} ({car.dealer.rating})
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {car.dealer.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {car.dealer.email}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {car.dealer.address}
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
