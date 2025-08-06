"use client"

import { Suspense } from "react"
import { TestDrivePage } from "@/components/test-drive/test-drive-page"

export default function TestDrive() {
  return (
    <Suspense fallback={<div>Yuklanmoqda...</div>}>
      <TestDrivePage />
    </Suspense>
  )
}
