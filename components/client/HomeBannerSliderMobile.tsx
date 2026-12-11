"use client";

import Image from "next/image";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/pagination";

import { BASE_URL } from "@/lib/url";

const banners = [
  `${BASE_URL}/wp-content/uploads/2026/12/mobile-banner-1-v2.webp`,
  `${BASE_URL}/wp-content/uploads/2026/12/mobile-banner-2-v2.webp`,
];

export default function HomeBannerSlider() {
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
          {index === 0 ? (
            <Image
              src={src}
              alt="B3NET holiday banner"
              width={1920}
              height={800}
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="background-image"
            />
          ) : (
            <a
              href="https://aisearch.b3net.com/"
              className="home-banner-link"
              aria-label="Get your free AI search audit"
            >
              <Image
                src={src}
                alt="B3NET homepage banner"
                width={1920}
                height={800}
                loading="lazy"
                sizes="100vw"
                className="background-image"
              />
            </a>
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
