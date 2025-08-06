"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const translations = {
  uz: {
    home: "Bosh sahifa",
    cars: "Mashinalar",
    rental: "Ijara",
    museum: "Muzey",
    blog: "Blog",
    login: "Kirish",
    register: "Ro'yxatdan o'tish",
    search: "Qidirish",
    featuredCars: "Tavsiya Etiladigan Mashinalar",
    popularBrands: "Mashhur Brendlar",
    worldsBest: "Dunyoning eng yaxshi avtomobil brendlari",
    viewAll: "Barcha mashinalarni ko'rish",
    details: "Batafsil",
    call: "Qo'ng'iroq",
    new: "Yangi",
    recommended: "Tavsiya",
    reviews: "sharh",
    cars_count: "mashinalar",
  },
  ru: {
    home: "Главная",
    cars: "Автомобили",
    rental: "Аренда",
    museum: "Музей",
    blog: "Блог",
    login: "Войти",
    register: "Регистрация",
    search: "Поиск",
    featuredCars: "Рекомендуемые Автомобили",
    popularBrands: "Популярные Бренды",
    worldsBest: "Лучшие автомобильные бренды мира",
    viewAll: "Посмотреть все автомобили",
    details: "Подробнее",
    call: "Звонок",
    new: "Новый",
    recommended: "Рекомендуем",
    reviews: "отзывов",
    cars_count: "автомобилей",
  },
  en: {
    home: "Home",
    cars: "Cars",
    rental: "Rental",
    museum: "Museum",
    blog: "Blog",
    login: "Login",
    register: "Register",
    search: "Search",
    featuredCars: "Featured Cars",
    popularBrands: "Popular Brands",
    worldsBest: "World's best automotive brands",
    viewAll: "View all cars",
    details: "Details",
    call: "Call",
    new: "New",
    recommended: "Recommended",
    reviews: "reviews",
    cars_count: "cars",
  },
};

const LanguageContext = createContext(undefined);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("uz");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language");
    if (savedLanguage && ["uz", "ru", "en"].includes(savedLanguage)) {
      setLanguage(savedLanguage);
    }
  }, []);

  const handleSetLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
