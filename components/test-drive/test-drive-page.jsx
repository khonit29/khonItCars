"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ArrowLeft, CalendarIcon, Clock, Car, CheckCircle } from "lucide-react";
import { format } from "date-fns";
import { uz } from "date-fns/locale";

export default function TestDrivePage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedDate, setSelectedDate] = useState();
  const [selectedTime, setSelectedTime] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    message: "",
  });

  const carId = searchParams.get("car");
  const carTitle = searchParams.get("title") || "Tanlangan mashina";

  const timeSlots = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Test drive so'rovi yuborildi:", {
      car: carTitle,
      date: selectedDate,
      time: selectedTime,
      ...formData,
    });
    setIsSubmitted(true);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">So'rov Yuborildi!</h2>
            <p className="text-gray-600 mb-6">
              Test drive so'rovingiz muvaffaqiyatli yuborildi. Tez orada siz bilan bog'lanamiz.
            </p>
            <div className="space-y-2 text-sm text-gray-500 mb-6">
              <p>
                <strong>Mashina:</strong> {decodeURIComponent(carTitle)}
              </p>
              {selectedDate && (
                <p>
                  <strong>Sana:</strong> {format(selectedDate, "dd MMMM yyyy", { locale: uz })}
                </p>
              )}
              {selectedTime && (
                <p>
                  <strong>Vaqt:</strong> {selectedTime}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Button className="w-full" onClick={() => router.push("/")}>Bosh sahifaga qaytish</Button>
              <Button variant="outline" className="w-full bg-transparent" onClick={() => router.back()}>Orqaga</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => router.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" /> Orqaga
            </Button>
            <h1 className="text-xl font-bold text-gray-900">Test Drive So'rovi</h1>
            <div></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Car className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="font-bold text-lg">{decodeURIComponent(carTitle)}</h2>
                  <p className="text-gray-600">Test drive uchun so'rov</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Ma'lumotlaringizni kiriting</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Ism Familiya *</Label>
                    <Input id="name" placeholder="Ismingizni kiriting" value={formData.name} onChange={(e) => handleInputChange("name", e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon raqam *</Label>
                    <Input id="phone" placeholder="+998 90 123 45 67" value={formData.phone} onChange={(e) => handleInputChange("phone", e.target.value)} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="email@example.com" value={formData.email} onChange={(e) => handleInputChange("email", e.target.value)} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Sana *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "dd MMMM yyyy", { locale: uz }) : "Sanani tanlang"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} disabled={(date) => date < new Date()} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <Label>Vaqt *</Label>
                    <Select value={selectedTime} onValueChange={setSelectedTime} required>
                      <SelectTrigger><SelectValue placeholder="Vaqtni tanlang" /></SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            <div className="flex items-center"><Clock className="w-4 h-4 mr-2" /> {time}</div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Joylashuv</Label>
                  <Select value={formData.location} onValueChange={(value) => handleInputChange("location", value)}>
                    <SelectTrigger><SelectValue placeholder="Shaharni tanlang" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tashkent">Toshkent</SelectItem>
                      <SelectItem value="samarkand">Samarqand</SelectItem>
                      <SelectItem value="bukhara">Buxoro</SelectItem>
                      <SelectItem value="andijan">Andijon</SelectItem>
                      <SelectItem value="namangan">Namangan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Qo'shimcha ma'lumot</Label>
                  <Textarea id="message" placeholder="Qo'shimcha savollar yoki izohlar..." value={formData.message} onChange={(e) => handleInputChange("message", e.target.value)} rows={4} />
                </div>
                <div className="flex space-x-4">
                  <Button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700" disabled={!formData.name || !formData.phone || !selectedDate || !selectedTime}>So'rov Yuborish</Button>
                  <Button type="button" variant="outline" onClick={() => router.back()}>Bekor qilish</Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">Test Drive Haqida</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• Test drive bepul va majburiyatsiz</p>
                <p>• Davomiyligi: 30-45 daqiqa</p>
                <p>• Haydovchilik guvohnomasi talab qilinadi</p>
                <p>• Sug'urta bizning tomonimizdan ta'minlanadi</p>
                <p>• Mutaxassis hamrohlik qiladi</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
