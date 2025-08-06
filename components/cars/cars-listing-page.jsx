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
    <div className="min-h-screen bg-gray-50">
      {/* JSX content unchanged, original JSX already valid */}
    </div>
  );
}
