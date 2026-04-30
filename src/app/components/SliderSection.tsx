import { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface Slide {
  title: string;
  description: string;
  image: string;
  category: string;
}

export function SliderSection() {
  const slides: Slide[] = [
    {
      title: "E-commerce Completo",
      description: "Loja virtual com painel administrativo e integração de pagamentos",
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800",
      category: "E-commerce"
    },
    {
      title: "Sistema de Gestão",
      description: "Plataforma completa para gerenciamento empresarial",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
      category: "Sistema"
    },
    {
      title: "App Mobile Premium",
      description: "Aplicativo nativo com design moderno e alta performance",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
      category: "Mobile"
    },
    {
      title: "Landing Page Conversão",
      description: "Página otimizada para maximizar conversões e vendas",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      category: "Landing Page"
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <div className="portfolio-slider">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="px-3">
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 shadow-2xl hover:shadow-blue-500/20 transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-blue-600/90 backdrop-blur-sm text-white text-sm rounded-full">
                    {slide.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl text-white mb-2">{slide.title}</h3>
                <p className="text-gray-400">{slide.description}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}