"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/pagination";

import { BASE_URL } from "@/lib/url";

const banners = [
  `${BASE_URL}/wp-content/uploads/2026/12/b3net-new-banner.webp`,
  `${BASE_URL}/wp-content/uploads/2026/07/B3net-Home-Banner.webp`,
];

type HomeBannerSliderProps = {
  children: ReactNode;
};

export default function HomeBannerSlider({ children }: HomeBannerSliderProps) {
  return (
    <Swiper
      className="home-banner-slider"
      modules={[Autoplay, Pagination]}
      slidesPerView={1}
      loop
      speed={800}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      aria-label="Homepage banners"
    >
      {banners.map((src, index) => (
        <SwiperSlide key={src}>
          <Image
            src={src}
            alt={index === 0 ? "B3NET holiday banner" : "B3NET homepage banner"}
            fill
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
            sizes="100vw"
            className="background-image"
          />
          {index === 1 && children}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
