"use client"

import CarDetailsPage from "@/components/cars/car-details-page"
import { useParams } from "next/navigation"

export default function CarDetails() {
  const {id} =useParams()
  return <CarDetailsPage carId={id} />
}
